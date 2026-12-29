from flask import Flask, request, jsonify, send_from_directory
import requests
from bs4 import BeautifulSoup
import re
import json
import os
import datetime
import threading
import hashlib

app = Flask(__name__, static_folder='public', static_url_path='')
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0

@app.after_request
def add_header(response):
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

# ─── 영구 캐시 & GitHub Gist 공용 DB 동기화 ────────────────────────────
_BUNDLED_CACHE_FILE = os.path.join(os.path.dirname(__file__), 'friend_cache.json')
CACHE_FILE = '/tmp/friend_cache.json' if os.environ.get('VERCEL') else _BUNDLED_CACHE_FILE
GITHUB_TOKEN = os.environ.get('GITHUB_TOKEN', '').strip()
GITHUB_GIST_ID = os.environ.get('GITHUB_GIST_ID', '').strip()
GIST_META_FILENAME = os.environ.get('GIST_META_FILENAME', 'ddr_meta_history.json').strip() or 'ddr_meta_history.json'

_gist_lock = threading.Lock()
_gist_state = {"loaded": False, "last_meta_hash": None}

def _gist_enabled():
    return bool(GITHUB_TOKEN and GITHUB_GIST_ID)

def _gist_headers():
    return {
        "Authorization": f"Bearer {GITHUB_TOKEN}",
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
    }

def _merge_meta(local_meta, remote_meta):
    lm = local_meta if isinstance(local_meta, dict) else {}
    rm = remote_meta if isinstance(remote_meta, dict) else {}
    merged = dict(rm)
    merged.update(lm)

    # max_adventure & latest_map_version은 더 큰 값 유지
    merged["max_adventure"] = max(int(lm.get("max_adventure") or 30000), int(rm.get("max_adventure") or 30000))
    def _vnum(v):
        m = re.search(r'(\d+)', str(v or ''))
        return int(m.group(1)) if m else 22
    merged["latest_map_version"] = f"V{max(22, _vnum(lm.get('latest_map_version')), _vnum(rm.get('latest_map_version')))}"

    # allmax_history 병합
    am = {}
    for src in (rm.get("allmax_history"), lm.get("allmax_history")):
        if not isinstance(src, dict):
            continue
        for k, entry in src.items():
            if not isinstance(entry, dict):
                continue
            cur = am.setdefault(k, {"nicName": entry.get("nicName", k), "versions": {}})
            if entry.get("nicName"):
                cur["nicName"] = entry["nicName"]
            for ver, vinfo in (entry.get("versions") or {}).items():
                if isinstance(vinfo, dict):
                    prev = cur["versions"].get(ver)
                    if not prev or (vinfo.get("updated_at", "") >= prev.get("updated_at", "")):
                        cur["versions"][ver] = vinfo
    merged["allmax_history"] = am

    # point_history 병합
    ph = {}
    for src in (rm.get("point_history"), lm.get("point_history")):
        if not isinstance(src, dict):
            continue
        for k, entry in src.items():
            if not isinstance(entry, dict):
                continue
            cur = ph.setdefault(k, {"versions": {}, "changes": []})
            for ver, vinfo in (entry.get("versions") or {}).items():
                if isinstance(vinfo, dict):
                    prev = cur["versions"].get(ver)
                    if not prev or (vinfo.get("updated_at", "") >= prev.get("updated_at", "")):
                        cur["versions"][ver] = vinfo
            seen = {
                (c.get("version"), c.get("date"), c.get("SPECIAL_POINT"), c.get("AP"), c.get("SP"), c.get("RANK_POINT"))
                for c in cur["changes"]
            }
            for c in (entry.get("changes") or []):
                if not isinstance(c, dict):
                    continue
                sig = (c.get("version"), c.get("date"), c.get("SPECIAL_POINT"), c.get("AP"), c.get("SP"), c.get("RANK_POINT"))
                if sig not in seen:
                    seen.add(sig)
                    cur["changes"].append(c)
            cur["changes"].sort(key=lambda x: str(x.get("date", "")))
            if len(cur["changes"]) > 40:
                cur["changes"] = cur["changes"][-40:]
    merged["point_history"] = ph
    return merged

def _pull_meta_from_gist():
    if not _gist_enabled():
        return None
    try:
        r = requests.get(f"https://api.github.com/gists/{GITHUB_GIST_ID}", headers=_gist_headers(), timeout=5)
        if r.status_code == 200:
            files = r.json().get("files") or {}
            fobj = files.get(GIST_META_FILENAME)
            if fobj and fobj.get("content"):
                return json.loads(fobj["content"])
    except Exception:
        pass
    return None

def _push_meta_to_gist_async(meta_snapshot):
    if not _gist_enabled():
        return
    def _worker():
        with _gist_lock:
            try:
                payload = {
                    "files": {
                        GIST_META_FILENAME: {
                            "content": json.dumps(meta_snapshot, ensure_ascii=False, indent=2)
                        }
                    }
                }
                requests.patch(
                    f"https://api.github.com/gists/{GITHUB_GIST_ID}",
                    headers=_gist_headers(),
                    json=payload,
                    timeout=8
                )
            except Exception:
                pass
    threading.Thread(target=_worker, daemon=True).start()

def load_cache():
    cache = {}
    src_file = CACHE_FILE if os.path.exists(CACHE_FILE) else (_BUNDLED_CACHE_FILE if os.path.exists(_BUNDLED_CACHE_FILE) else None)
    if src_file:
        try:
            with open(src_file, 'r', encoding='utf-8') as f:
                cache = json.load(f)
        except Exception:
            cache = {}
    if _gist_enabled() and not _gist_state["loaded"]:
        with _gist_lock:
            if not _gist_state["loaded"]:
                remote_meta = _pull_meta_from_gist()
                if isinstance(remote_meta, dict):
                    cache["_meta"] = _merge_meta(cache.get("_meta"), remote_meta)
                    try:
                        with open(CACHE_FILE, 'w', encoding='utf-8') as f:
                            json.dump(cache, f, ensure_ascii=False, indent=2)
                    except Exception:
                        pass
                _gist_state["loaded"] = True
    return cache

def save_cache(cache):
    try:
        with open(CACHE_FILE, 'w', encoding='utf-8') as f:
            json.dump(cache, f, ensure_ascii=False, indent=2)
    except Exception:
        pass
    if _gist_enabled() and isinstance(cache.get("_meta"), dict):
        try:
            meta_copy = json.loads(json.dumps(cache["_meta"], ensure_ascii=False))
            meta_hash = hashlib.sha256(json.dumps(meta_copy, sort_keys=True, ensure_ascii=False).encode('utf-8')).hexdigest()
            if meta_hash != _gist_state["last_meta_hash"]:
                _gist_state["last_meta_hash"] = meta_hash
                _push_meta_to_gist_async(meta_copy)
        except Exception:
            pass
# ─────────────────────────────────────────────────────────────────────

LINK_NAME_MAPPING = {
    1: '손오공', 2: '크리링', 3: '야무치', 4: '천진반', 5: '무천도사',
    6: '피콜로', 7: '라데츠', 8: '내퍼', 9: '베지터', 10: '굴드',
    11: '리쿰', 12: '지스', 13: '버터', 14: '기뉴', 15: '사탄',
    16: '어린손오반', 17: '프리저', 18: '콜드대왕', 19: '네일', 20: '인조인간16호',
    21: '인조인간19호', 22: '인조인간20호', 23: '인조인간17호', 24: '인조인간18호', 25: '셀',
    26: '트랭크스(미래)', 27: '부르마', 28: '야콩', 29: '데브라', 30: '비비디',
    31: '마인부우', 32: '손오반', 33: '도도리아', 34: '비델', 35: '손오천',
    36: '트랭크스(어린)', 37: '자봉', 38: '쿠우라', 39: '인조인간15호', 40: '인조인간14호',
    41: '우부', 42: '타피온', 43: '농부', 44: '인조인간13호', 45: '자넨바',
    46: '블루장군', 47: '브로리(전설)', 48: '버독', 49: '타레스', 50: '박테리안',
    51: '우마왕', 52: '팡', 53: '하야이드래곤', 54: '브로리(약해진)', 55: '아리',
    56: '파이크한', 57: '베이비', 58: '리루도', 59: '인조인간8호', 60: '심벌', 61: '유린',
    62: '메탈 쿠우라', 63: '킹 베지터', 64: '로드 슬러그', 65: '블랙 오공', 66: '자마스',
    67: '보자크', 68: '인조인간 21호', 69: '랭커 케일', 70: '케일(약해진)'
}

HERO_ALIASES = {
    "손오공": ["손오공", "초사이어인손오공", "극의손오공", "무의식의극의"],
    "베지터": ["베지터", "초사이어인베지터", "마인베지터"],
    "어린손오반": ["어린손오반", "손오반(어린)", "손오반 (어린)", "어린 손오반", "어린오반", "오반(어린)"],
    "손오반": ["손오반", "미스틱손오반", "얼티밋손오반", "청년손오반"],
    "트랭크스(미래)": ["트랭크스(미래)", "미래트랭크스", "트랭크스미래", "트랭크스"],
    "트랭크스(어린)": ["트랭크스(어린)", "어린트랭크스", "트랭크스어린", "어린트랭"],
    "자봉": ["자봉", "자붕"],
    "쿠우라": ["최종쿠우라", "쿠우라"],
    "우부": ["우부", "슈퍼우부"],
    "타피온": ["타피온", "환상의용사", "용사", "힐데건"],
    "브로리(전설)": ["브로리(전설)", "전설의브로리", "전설브로리", "브로리"],
    "브로리(약해진)": ["브로리(약해진)", "약해진브로리", "약브로리"],
    "메탈 쿠우라": ["메탈 쿠우라", "메탈쿠우라"],
    "킹 베지터": ["킹 베지터", "킹베지터", "베지터왕"],
    "로드 슬러그": ["로드 슬러그", "로드슬러그", "슬러그"],
    "블랙 오공": ["블랙 오공", "블랙오공", "오공블랙"],
    "자마스": ["자마스", "자미스", "합체자마스"],
    "보자크": ["보자크", "풀파워보자크"],
    "인조인간 21호": ["인조인간 21호", "인조인간21호", "진마인21호", "마인21호", "21호"],
    "랭커 케일": ["랭커 케일", "랭커케일"],
    "케일(약해진)": ["케일(약해진)", "약해진케일", "케일"]
}

# 긴 별칭(손오반(어린), 킹베지터, 메탈쿠우라, 블랙오공 등)이 짧은 기본형보다 먼저 매칭되도록 정렬
ALL_HERO_MATCH_RULES = []
for _sid, _bname in LINK_NAME_MAPPING.items():
    _aliases = HERO_ALIASES.get(_bname, [_bname])
    for _al in _aliases:
        _norm = re.sub(r"\s+", "", _al)
        ALL_HERO_MATCH_RULES.append((_sid, _bname, _norm))

ALL_HERO_MATCH_RULES.sort(key=lambda x: len(x[2]), reverse=True)

def is_safe_hero_display_name(slot_id_int, disp_name):
    """각 슬롯 고유 캐릭터 분리를 위해 다른 캐릭터의 표시명이 잘못 들어가지 않도록 검증"""
    if not disp_name:
        return True
    s = str(disp_name).replace(" ", "")
    if slot_id_int == 32 and "어린" in s:
        return False
    if slot_id_int == 16 and ("미스틱" in s or "얼티밋" in s):
        return False
    if slot_id_int == 9 and ("킹" in s or "왕" in s):
        return False
    if slot_id_int == 63 and "킹" not in s and "왕" not in s:
        return False
    if slot_id_int == 38 and "메탈" in s:
        return False
    if slot_id_int == 62 and "메탈" not in s:
        return False
    if slot_id_int == 1 and "블랙" in s:
        return False
    if slot_id_int == 65 and "블랙" not in s:
        return False
    if slot_id_int == 26 and "어린" in s:
        return False
    if slot_id_int == 36 and "어린" not in s:
        return False
    if slot_id_int == 47 and "약해진" in s:
        return False
    if slot_id_int == 54 and "약해진" not in s and "약브" not in s:
        return False
    if slot_id_int == 69 and "약해진" in s:
        return False
    if slot_id_int == 70 and "랭커" in s:
        return False
    return True

HERO_COMPATIBILITY_GROUPS = {
    "우부": ["우부", "슈퍼우부"],
    "슈퍼우부": ["우부", "슈퍼우부"],
    "자봉": ["자봉", "자붕"],
    "타피온": ["타피온", "용사", "환상의용사", "힐데건"]
}

import base64

def get_slot_save_date(slot_str, merged_data):
    k_d3 = f"DATA3_{slot_str}"
    if k_d3 in merged_data:
        val = str(merged_data[k_d3])
        m = re.search(r'\b(20\d{6})\b', val)
        if m:
            return m.group(1)
        try:
            decoded = base64.b64decode(val).decode('utf-8', errors='ignore')
            m = re.search(r'\b(20\d{6})\b', decoded)
            if m:
                return m.group(1)
        except:
            pass
    for k_prefix in ["DATA1_", "DATA2_"]:
        k = f"{k_prefix}{slot_str}"
        if k in merged_data:
            val = str(merged_data[k])
            m = re.search(r'\b(20\d{6})\b', val)
            if m:
                return m.group(1)
            try:
                decoded = base64.b64decode(val).decode('utf-8', errors='ignore')
                m = re.search(r'\b(20\d{6})\b', decoded)
                if m:
                    return m.group(1)
            except:
                pass
    return None

def parse_ymd_to_date(ymd_str):
    try:
        return datetime.date(int(ymd_str[0:4]), int(ymd_str[4:6]), int(ymd_str[6:8]))
    except:
        return None
def parse_log_td(td_html):
    # Remove br tags and replace with newlines
    text = re.sub(r"<br\s*/?>", "\n", td_html)
    # Strip any other HTML tags
    text = re.sub(r"<[^>]+>", "", text)
    text = text.strip()
    
    # Try to wrap in curly braces and parse as JSON
    json_str = "{" + text + "}"
    # Clean up trailing commas before closing braces
    json_str = re.sub(r",\s*}", "}", json_str)
    
    data = {}
    try:
        data = json.loads(json_str)
    except Exception as e:
        # Fallback to manual key-value extraction using regex
        data = {}
        # Find "key": "value" or "key": numeric
        pairs = re.findall(r'"([^"]+)"\s*:\s*(?:"([^"]*)"|([0-9\.\-]+))', text)
        for p in pairs:
            key = p[0]
            val = p[1] if p[1] else p[2]
            if p[2]:  # If it was matched as a number
                try:
                    if "." in val:
                        val = float(val)
                    else:
                        val = int(val)
                except:
                    pass
            data[key] = val

    # 로그 텍스트 내의 친구 이름 동적 추출 로직 (유연한 라인 검출 및 정제)
    slots = set(re.findall(r"DATA1_(\d+)", text))
    if not slots:
        slots = set(re.findall(r"DATA1.*?(\d+)", text))

    friend_name = None
    for line in text.split("\n"):
        line = line.strip()
        if "친구" in line:
            if ":" in line:
                parts = line.split(":", 1)
                if len(parts) > 1:
                    content = parts[1].strip()
                    # 'Lv4341' 이나 'Lv 4341' 등 레벨 정보 제거
                    content = re.sub(r"^Lv\s*\d+", "", content, flags=re.IGNORECASE).strip()
                    # 워크래프트 컬러코드 및 특수태그 제거
                    content = re.sub(r"\|c[0-9a-fA-F]{8}", "", content)
                    content = re.sub(r"\|r", "", content)
                    content = re.sub(r"『친구』", "", content)
                    content = re.sub(r"\[친구\]", "", content)
                    content = content.strip()
                    if content:
                        friend_name = content
                        break

    if friend_name:
        for slot in slots:
            data[f"FRIEND_NAME_{slot}"] = friend_name

    return data

def iso_to_m16_date(iso_str):
    if not iso_str:
        return None
    try:
        # Match YYYY-MM-DDTHH:MM:SS
        m = re.match(r"(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})", iso_str)
        if m:
            year, month, day, hour, minute, second = m.groups()
            return f"{month}/{day}/{year} {hour}:{minute}:{second}"
    except:
        pass
    return None

def get_latest_log_char(nicName):
    url = "https://logs2.m16tool.xyz/Game/DRR/UserLog/GetLog2"
    current_month = datetime.datetime.now().strftime("%Y-%m")
    
    data = {
        "nicName": nicName,
        "character": "JN_DATA_1",
        "index": "0",
        "search": "",
        "Month": current_month
    }
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    try:
        response = requests.post(url, data=data, headers=headers, timeout=3)
        if response.status_code != 200:
            return None, None
            
        decoded_text = response.content.decode('utf-8', errors='ignore')
        res = json.loads(decoded_text)
        
        if not res.get("success") or "data" not in res or not res["data"]:
            return None, None
            
        log_texts = []
        latest_date_iso = None
        for item in res["data"][:3]:
            obj = json.loads(item)
            if latest_date_iso is None:
                latest_date_iso = obj.get("CreateDate")
            log_texts.append(obj.get("Loging", ""))
                
        full_text = "\n".join(log_texts)
        full_text_clean = full_text.replace("<br>", "\n").replace("<br/>", "\n")
        
        match = re.search(r"영웅\s*:\s*Lv\d+\s*(?:\|c[0-9a-fA-F]{8})?(?:『영웅』|『친구』)?(?:\|r)?\s*([^\n\r]+)", full_text_clean)
        if match:
            char_name = match.group(1).strip()
            # 워크래프트 컬러코드 및 태그 제거
            char_name = re.sub(r"\|c[0-9a-fA-F]{8}", "", char_name)
            char_name = re.sub(r"\|r", "", char_name)
            char_name = re.sub(r"『영웅』", "", char_name)
            # [2차 각성] 등은 공백으로 변환하여 표시명에 포함 (ex: "인조인간 16호[2차 각성]" → "인조인간 16호 2차 각성")
            char_name = re.sub(r"\[", " ", char_name)
            char_name = re.sub(r"\]", "", char_name)
            char_name = re.sub(r"\s+", " ", char_name).strip()
            formatted_date = iso_to_m16_date(latest_date_iso)
            return char_name, formatted_date
            
    except:
        pass
        
    return None, None

@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/multi')
def multi():
    return app.send_static_file('multi.html')

@app.route('/api/logs')
def get_logs():
    nicName = request.args.get('nicName', '').strip()
    if not nicName:
        return jsonify({"success": False, "error": "Nickname is required"}), 400
        
    import time
    url = f"https://m16tool.xyz/Game/DRR/UserLog/LogResult?nicName={nicName}&_={int(time.time() * 1000)}"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache"
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code != 200:
            return jsonify({"success": False, "error": f"Failed to fetch logs from server (Status Code: {response.status_code})"}), 500
            
        response.encoding = 'utf-8'
        soup = BeautifulSoup(response.text, 'html.parser')
        tbody = soup.find('tbody')
        if not tbody:
            return jsonify({"success": False, "error": "No log data found for this nickname."}), 404
            
        rows = tbody.find_all('tr')
        if not rows:
            return jsonify({"success": False, "error": "No log entries found."}), 404
            
        # Parse all rows and extract data
        log_entries = []
        for row in rows:
            cols = row.find_all('td')
            if len(cols) >= 3:
                char_file = cols[0].text.strip()
                # Get the raw inner HTML of the data cell to preserve br tags
                data_html = "".join([str(c) for c in cols[1].contents])
                date_str = cols[-1].text.strip()
                
                parsed_data = parse_log_td(data_html)
                log_entries.append({
                    "char_file": char_file,
                    "data": parsed_data,
                    "date": date_str
                })
        
        # Sort logs by date (oldest first) so that newer entries overwrite older ones in our merge
        # Date format: e.g. "06/02/2026 18:09:32" (MM/DD/YYYY HH:MM:SS)
        def parse_date(date_str):
            try:
                # Match MM/DD/YYYY HH:MM:SS
                m = re.match(r"(\d+)/(\d+)/(\d+)\s+(\d+):(\d+):(\d+)", date_str)
                if m:
                    month, day, year, hour, minute, second = map(int, m.groups())
                    return (year, month, day, hour, minute, second)
            except:
                pass
            return (0, 0, 0, 0, 0, 0)
            
        log_entries.sort(key=lambda x: parse_date(x['date']))
        
        # Merge character states (newest overwrites oldest)
        merged_data = {}
        latest_date = ""
        slot_dates = {}
        for entry in log_entries:
            merged_data.update(entry['data'])
            latest_date = entry['date']  # Keep track of the absolute newest save date
            
            # Extract slot number from char_file ONLY for "nickname_N.txt" patterns.
            # JN_DATA_1, JN_DATA_2 등 파일명의 숫자는 슬롯번호가 아닌 파일 인덱스이므로 무시.
            # 슬롯번호는 반드시 닉네임_숫자.txt 형식이어야 함 (e.g. goodwin_5.txt → slot 5)
            char_file = entry['char_file']
            m_slot = re.search(r'^[A-Za-z0-9가-힣]+_(\d+)(?:\.txt)?$', char_file)
            if m_slot and not char_file.upper().startswith('JN_'):
                slot_num = int(m_slot.group(1))
                slot_dates[str(slot_num)] = entry['date']

        # Fetch additional recent logs from GetLog (without Month filter) to extract latest friend names
        # Scan pages 4 to 0 (oldest to newest in the range) so that newer logs overwrite older ones.
        # GetLog에서 최신 친구/영웅 이름 수집 (타임아웃 시 이 블록만 스킵, 캐시는 항상 적용)
        candidates = []
        try:
            import time
            ajax_url = f"https://logs2.m16tool.xyz/Game/DRR/UserLog/GetLog?_={int(time.time() * 1000)}"
            ajax_headers = {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                "Content-Type": "application/x-www-form-urlencoded",
                "Cache-Control": "no-cache",
                "Pragma": "no-cache"
            }
            
            pages_data = []
            getlog_start = time.time()
            for page_idx in range(4):  # 최대 4페이지로 제한하여 지연 방지
                if time.time() - getlog_start > 6.0:
                    break  # 전체 조회 6초 초과 시 즉시 중단하고 수집된 데이터 반환
                try:
                    ajax_data = {
                        "nicName": nicName,
                        "character": "JN_DATA_1",
                        "index": page_idx
                    }
                    ajax_resp = requests.post(ajax_url, data=ajax_data, headers=ajax_headers, timeout=3)
                    if ajax_resp.status_code == 200:
                        ajax_res = ajax_resp.json()
                        if ajax_res.get("success") and "data" in ajax_res and ajax_res["data"]:
                            pages_data.append(ajax_res["data"])
                        else:
                            break
                    else:
                        break
                except Exception:
                    break  # 한 페이지 실패 시 조회 중단, 이미 수집된 pages_data로 계속
            
            # 1. Collect all candidates from oldest to newest
            latest_new_link_total = None
            slot_new_links = {}
            for page_logs in reversed(pages_data):
                # Reverse log entries inside each page to process oldest first
                for item in reversed(page_logs):
                    obj = json.loads(item)
                    loging_html = obj.get("Loging", "")
                    if loging_html:
                        try:
                            loging_html = loging_html.encode('latin1').decode('cp949', errors='ignore')
                        except:
                            pass
                        # Clean up HTML tags and get raw text
                        text_clean = re.sub(r"<br\s*/?>", "\n", loging_html)
                        text_clean = re.sub(r"<[^>]+>", "", text_clean).strip()

                        # Extract v22 new link points (새 총 링크 / 새 영웅 링크)
                        m_new_total = re.search(r"새\s*총\s*링크\s*:\s*([\d,]+)", text_clean)
                        if m_new_total:
                            try:
                                latest_new_link_total = int(m_new_total.group(1).replace(",", ""))
                            except Exception:
                                pass
                        new_hero_link_val = None
                        m_new_hero = re.search(r"새\s*영웅\s*링크\s*:\s*([\d,]+)", text_clean)
                        if m_new_hero:
                            try:
                                new_hero_link_val = int(m_new_hero.group(1).replace(",", ""))
                            except Exception:
                                pass
                        
                        # Extract friend name
                        friend_name = None
                        for line in text_clean.split("\n"):
                            line = line.strip()
                            if "친구" in line:
                                if ":" in line:
                                    parts = line.split(":", 1)
                                    if len(parts) > 1:
                                        content = parts[1].strip()
                                        content = re.sub(r"^Lv\s*\d+", "", content, flags=re.IGNORECASE).strip()
                                        content = re.sub(r"\|c[0-9a-fA-F]{8}", "", content)
                                        content = re.sub(r"\|r", "", content)
                                        content = re.sub(r"『친구』", "", content)
                                        content = re.sub(r"\[친구\]", "", content)
                                        content = content.strip()
                                        if content:
                                            friend_name = content
                                            break
                        
                        # Extract hero name
                        hero_name = None
                        hero_display_name = None
                        matched_slot_id = None
                        hero_match = re.search(r"영웅\s*:\s*Lv\d+\s*(?:\|c[0-9a-fA-F]{8})?(?:『영웅』|『용사』|『환상의 용사』)?(?:\|r)?\s*([^\n\r]+)", text_clean)
                        if hero_match:
                            hero_raw = hero_match.group(1).strip()
                            hero_raw = re.sub(r"\|c[0-9a-fA-F]{8}", "", hero_raw)
                            hero_raw = re.sub(r"\|r", "", hero_raw)
                            hero_raw = re.sub(r"『영웅』|『용사』|『환상의 용사』", "", hero_raw).strip()
                            # 표시명: [] 기호를 공백으로 정리 (ex: "인조인간 16호[2차 각성]" → "인조인간 16호 2차 각성")
                            display_raw = re.sub(r"\[", " ", hero_raw)
                            display_raw = re.sub(r"\]", "", display_raw)
                            hero_display_name = re.sub(r"\s+", " ", display_raw).strip()
                            # 슬롯 매칭용: 공백 정규화 + [] 제거
                            hero_line = re.sub(r"\[.*?\]", "", hero_raw)
                            hero_line = re.sub(r"\s+", "", hero_line)
                            
                            for slot_id, char_basic_name, norm_alias in ALL_HERO_MATCH_RULES:
                                if norm_alias in hero_line:
                                    hero_name = char_basic_name
                                    matched_slot_id = slot_id
                                    break

                        if matched_slot_id and new_hero_link_val is not None:
                            if is_safe_hero_display_name(matched_slot_id, hero_display_name):
                                slot_new_links[matched_slot_id] = new_hero_link_val
                                    
                        if hero_name and friend_name:
                            candidates.append({
                                "hero_name": hero_name,
                                "hero_display_name": hero_display_name or hero_name,
                                "friend_name": friend_name,
                                "CreateDate": obj.get("CreateDate")
                            })

            if latest_new_link_total is not None:
                merged_data["NEW_LINK_TOTAL"] = latest_new_link_total
            for sid, nval in slot_new_links.items():
                merged_data[f"NEW_LINK_{sid}"] = nval
            
            # 2. Map candidates to corresponding slots
            for idx, cand in enumerate(candidates):
                hero_name = cand["hero_name"]
                hero_display_name = cand.get("hero_display_name", hero_name)
                friend_name = cand["friend_name"]
                log_date_str = cand["CreateDate"]
                
                is_very_recent = (len(candidates) - idx) <= 10
                
                log_ymd = None
                if log_date_str:
                    m_log = re.match(r"(\d{4})-(\d{2})-(\d{2})", log_date_str)
                    if m_log:
                        log_ymd = m_log.group(1) + m_log.group(2) + m_log.group(3)
                
                for key in list(merged_data.keys()):
                    if key.startswith("DATA1_"):
                        slot_str = key.split("_")[1]
                        slot_id_int = int(slot_str)
                        slot_name = LINK_NAME_MAPPING.get(slot_id_int)
                        is_hero_match = (slot_name == hero_name)
                        if is_hero_match and is_safe_hero_display_name(slot_id_int, hero_display_name):
                            merged_data[f"FRIEND_NAME_{slot_str}"] = friend_name
                            merged_data[f"HERO_DISPLAY_NAME_{slot_str}"] = hero_display_name

        except Exception as ex:
            import traceback
            traceback.print_exc()

        # ─────────────────────────────────────────────────────────────────────
        # 캐시 로드/업데이트/저장 및 버전별 최대 모험진행도 자동 학습
        # ─────────────────────────────────────────────────────────────────────
        known_max_adventure = 30000
        try:
            cache = load_cache()
            meta_cache = cache.get("_meta", {}) if isinstance(cache.get("_meta"), dict) else {}
            known_max_adventure = max(30000, int(meta_cache.get("max_adventure", 30000) or 30000))

            # 정상 캐릭터 슬롯(d1 길이 97)에서 관측된 최고 모험진행도로 신버전 상한 자동 갱신
            for k_d1, raw_d1 in merged_data.items():
                if k_d1.startswith("DATA1_") and raw_d1:
                    s_d1 = str(raw_d1).strip()
                    if "," in s_d1:
                        arr_d1 = [x.strip() for x in s_d1.split(",")]
                    else:
                        try:
                            pad_d1 = s_d1 + "=" * ((4 - len(s_d1) % 4) % 4)
                            arr_d1 = [x.strip() for x in base64.b64decode(pad_d1).decode("utf-8", errors="ignore").split(",")]
                        except Exception:
                            arr_d1 = []
                    if len(arr_d1) == 97 and (arr_d1[0] == "" or arr_d1[0].isdigit()):
                        try:
                            adv_val = int(arr_d1[16] or 0)
                            if 30000 < adv_val <= 200000:
                                if adv_val % 100 == 0 or (adv_val - 1) % 100 == 0:
                                    cand_cap = adv_val
                                else:
                                    cand_cap = ((adv_val + 99) // 100) * 100
                                if cand_cap > known_max_adventure:
                                    known_max_adventure = cand_cap
                        except Exception:
                            pass

            meta_cache["max_adventure"] = known_max_adventure

            # 맵 버전 추출 (SEASON_TITLE_VER / 시즌 포인트 획득 기반, 예: 'v21.0' -> 'V21')
            def _parse_ver_num(ver_str):
                if not ver_str:
                    return 0
                m_v = re.search(r'v?(\d+)', str(ver_str), re.IGNORECASE)
                return int(m_v.group(1)) if m_v else 0

            raw_ver_str = merged_data.get("SEASON_TITLE_VER") or merged_data.get("시즌 포인트 획득") or ""
            user_ver_num = _parse_ver_num(raw_ver_str)
            prev_latest_num = _parse_ver_num(meta_cache.get("latest_map_version", "V21"))
            latest_ver_num = max(21, prev_latest_num, user_ver_num)
            latest_map_version = f"V{latest_ver_num}"
            user_map_version = f"V{user_ver_num}" if user_ver_num > 0 else latest_map_version
            meta_cache["latest_map_version"] = latest_map_version

            allmax_hist = meta_cache.get("allmax_history")
            if not isinstance(allmax_hist, dict):
                allmax_hist = {}
            if "1m60cm" not in allmax_hist:
                allmax_hist["1m60cm"] = {
                    "nicName": "1m60cm",
                    "versions": {
                        "V20": {"count": 66, "total": 66, "is_all_chars": True, "updated_at": "2026-11-08"}
                    }
                }
            meta_cache["allmax_history"] = allmax_hist
            cache["_meta"] = meta_cache

            user_allmax_versions = allmax_hist.get(nicName.lower(), {}).get("versions", {})

            # 4대 포인트(기여점수, 엔젤포인트, 시즌포인트, 랭킹포인트) 버전별/변동 이력 기록
            point_hist_all = meta_cache.get("point_history")
            if not isinstance(point_hist_all, dict):
                point_hist_all = {}
            nic_key = nicName.lower()
            user_ph = point_hist_all.get(nic_key)
            if not isinstance(user_ph, dict):
                user_ph = {"versions": {}, "changes": []}
            ph_versions = user_ph.get("versions") if isinstance(user_ph.get("versions"), dict) else {}
            ph_changes = user_ph.get("changes") if isinstance(user_ph.get("changes"), list) else []

            from datetime import datetime
            now_ph = datetime.now().strftime("%Y-%m-%d %H:%M")
            cur_pts = {
                "SPECIAL_POINT": int(merged_data.get("SPECIAL_POINT") or 0),
                "AP": int(merged_data.get("AP") or 0),
                "SP": int(merged_data.get("SP") or 0),
                "RANK_POINT": int(merged_data.get("RANK_POINT") or 0),
            }
            ph_versions[user_map_version] = {
                **cur_pts,
                "updated_at": now_ph
            }
            last_change = ph_changes[-1] if ph_changes else None
            if (
                not last_change
                or last_change.get("version") != user_map_version
                or any(int(last_change.get(k, -1)) != cur_pts[k] for k in cur_pts)
            ):
                ph_changes.append({
                    "version": user_map_version,
                    "date": now_ph,
                    **cur_pts
                })
                if len(ph_changes) > 40:
                    ph_changes = ph_changes[-40:]
            user_ph = {"versions": ph_versions, "changes": ph_changes}
            point_hist_all[nic_key] = user_ph
            meta_cache["point_history"] = point_hist_all
            cache["_meta"] = meta_cache
            user_point_history = user_ph

            nic_cache = cache.get(nicName, {})
            if not isinstance(nic_cache, dict):
                nic_cache = {}

            # v22 새 총 링크 캐시 저장/복원
            if "NEW_LINK_TOTAL" in merged_data and merged_data["NEW_LINK_TOTAL"] is not None:
                nic_cache["_new_link_total"] = int(merged_data["NEW_LINK_TOTAL"])
            elif isinstance(nic_cache.get("_new_link_total"), (int, float)):
                merged_data["NEW_LINK_TOTAL"] = int(nic_cache["_new_link_total"])

            for key in list(merged_data.keys()):
                if key.startswith("DATA1_"):
                    slot_str = key.split("_")[1]
                    fn_key = f"FRIEND_NAME_{slot_str}"
                    dn_key = f"HERO_DISPLAY_NAME_{slot_str}"
                    nl_key = f"NEW_LINK_{slot_str}"
                    existing_slot = nic_cache.get(slot_str) if isinstance(nic_cache.get(slot_str), dict) else {}
                    # 이번 로그에서 찾은 게 있으면 캐시 업데이트
                    if fn_key in merged_data:
                        disp_name = merged_data.get(dn_key, "")
                        if is_safe_hero_display_name(int(slot_str), disp_name):
                            updated_slot = dict(existing_slot)
                            updated_slot["friend_name"] = merged_data[fn_key]
                            updated_slot["hero_display_name"] = disp_name
                            nic_cache[slot_str] = updated_slot
                            existing_slot = updated_slot
                    # 이번 로그에서 못 찾았지만 캐시에 있으면 캐시에서 보충
                    elif existing_slot.get("friend_name"):
                        merged_data[fn_key] = existing_slot["friend_name"]
                        disp_name = existing_slot.get("hero_display_name")
                        if disp_name and is_safe_hero_display_name(int(slot_str), disp_name):
                            merged_data[dn_key] = disp_name

                    # v22 새 영웅 링크 캐시 저장/복원
                    if nl_key in merged_data and merged_data[nl_key] is not None:
                        updated_slot = dict(existing_slot)
                        updated_slot["new_link"] = int(merged_data[nl_key])
                        nic_cache[slot_str] = updated_slot
                    elif isinstance(existing_slot.get("new_link"), (int, float)):
                        merged_data[nl_key] = int(existing_slot["new_link"])

            # 캐시에 있지만 merged_data에 DATA1_이 없는 슬롯도 보충 (예: 슬롯 비활성화 상태)
            for slot_str, slot_data in nic_cache.items():
                if not str(slot_str).isdigit() or not isinstance(slot_data, dict):
                    continue
                fn_key = f"FRIEND_NAME_{slot_str}"
                dn_key = f"HERO_DISPLAY_NAME_{slot_str}"
                nl_key = f"NEW_LINK_{slot_str}"
                slot_id_val = int(slot_str)
                if fn_key not in merged_data and slot_data.get("friend_name"):
                    merged_data[fn_key] = slot_data["friend_name"]
                disp_name = slot_data.get("hero_display_name")
                if dn_key not in merged_data and disp_name and is_safe_hero_display_name(slot_id_val, disp_name):
                    merged_data[dn_key] = disp_name
                if nl_key not in merged_data and isinstance(slot_data.get("new_link"), (int, float)):
                    merged_data[nl_key] = int(slot_data["new_link"])

            # 캐시 저장
            cache[nicName] = nic_cache
            save_cache(cache)

        except Exception as ex:
            import traceback
            traceback.print_exc()

        # Fetch latest played character & date from logs2 AJAX endpoint
        latest_log_char, latest_log_date = get_latest_log_char(nicName)
        if latest_log_date and latest_log_char:
            if parse_date(latest_log_date) > parse_date(latest_date):
                latest_date = latest_log_date

        return jsonify({
            "success": True,
            "nicName": nicName,
            "latest_date": latest_date,
            "latest_log_character": latest_log_char,
            "latest_log_date": latest_log_date,
            "slot_dates": slot_dates,
            "max_adventure": known_max_adventure,
            "latest_map_version": locals().get("latest_map_version", "V21"),
            "user_map_version": locals().get("user_map_version", "V21"),
            "allmax_history": locals().get("user_allmax_versions", {}),
            "point_history": locals().get("user_point_history", {"versions": {}, "changes": []}),
            "data": merged_data
        })
        
    except requests.exceptions.Timeout:
        return jsonify({"success": False, "error": "Request to m16tool.xyz timed out."}), 504
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/allmax-history', methods=['GET'])
def get_allmax_history():
    cache = load_cache()
    meta_cache = cache.get("_meta", {}) if isinstance(cache.get("_meta"), dict) else {}
    allmax_hist = meta_cache.get("allmax_history", {}) if isinstance(meta_cache.get("allmax_history"), dict) else {}
    if "1m60cm" not in allmax_hist:
        allmax_hist["1m60cm"] = {
            "nicName": "1m60cm",
            "versions": {
                "V20": {"count": 66, "total": 66, "is_all_chars": True, "updated_at": "2026-11-08"}
            }
        }
    return jsonify({
        "success": True,
        "latest_map_version": meta_cache.get("latest_map_version", "V22"),
        "max_adventure": max(30000, int(meta_cache.get("max_adventure", 30000) or 30000)),
        "gist_sync_enabled": _gist_enabled(),
        "users": allmax_hist
    })

@app.route('/api/allmax-record', methods=['POST'])
def record_allmax_history():
    payload = request.get_json(silent=True) or {}
    nic = (payload.get("nicName") or "").strip()
    version = (payload.get("version") or "").strip().upper()
    if not nic or not version:
        return jsonify({"success": False, "error": "nicName and version are required"}), 400
    all_max_count = int(payload.get("allMaxCount") or 0)
    total_chars = int(payload.get("totalChars") or 0)
    chars = payload.get("chars") or []

    cache = load_cache()
    meta_cache = cache.get("_meta", {}) if isinstance(cache.get("_meta"), dict) else {}
    allmax_hist = meta_cache.get("allmax_history")
    if not isinstance(allmax_hist, dict):
        allmax_hist = {}
    key = nic.lower()
    entry = allmax_hist.get(key) if isinstance(allmax_hist.get(key), dict) else {"nicName": nic, "versions": {}}
    entry["nicName"] = nic
    versions = entry.get("versions") if isinstance(entry.get("versions"), dict) else {}

    from datetime import datetime
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    is_all_chars = (total_chars > 0 and all_max_count >= total_chars)
    if is_all_chars:
        versions[version] = {
            "count": all_max_count,
            "total": total_chars,
            "is_all_chars": True,
            "chars": chars[:15],
            "updated_at": now_str
        }
    else:
        versions.pop(version, None)

    if versions:
        entry["versions"] = versions
        allmax_hist[key] = entry
    else:
        allmax_hist.pop(key, None)

    meta_cache["allmax_history"] = allmax_hist
    cache["_meta"] = meta_cache
    save_cache(cache)

    return jsonify({
        "success": True,
        "latest_map_version": meta_cache.get("latest_map_version", "V21"),
        "versions": versions
    })

@app.route('/api/rankings')
def get_rankings():
    board = request.args.get('board', '유저랭킹').strip()
    import urllib.parse
    import concurrent.futures
    board_encoded = urllib.parse.quote(board)
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    
    def fetch_page(page_idx):
        url = f"https://m16tool.xyz/Game/DRR/Rank/Index?index={page_idx}&board={board_encoded}"
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code != 200:
            raise Exception(f"Failed to fetch page {page_idx} (Status Code: {response.status_code})")
        response.encoding = 'utf-8'
        return page_idx, response.text

    try:
        pages_data = {}
        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
            future_to_page = {executor.submit(fetch_page, idx): idx for idx in range(1, 6)}
            for future in concurrent.futures.as_completed(future_to_page):
                idx = future_to_page[future]
                pages_data[idx] = future.result()[1]
                
        rankings = []
        for idx in range(1, 6):
            html = pages_data.get(idx)
            if not html:
                continue
            soup = BeautifulSoup(html, 'html.parser')
            tbody = soup.find('tbody')
            if not tbody:
                continue
            rows = tbody.find_all('tr')
            for row in rows:
                cols = row.find_all('td')
                if len(cols) >= 3:
                    rank_str = cols[0].text.strip()
                    name_html = str(cols[1])
                    score_str = cols[2].text.strip()
                    
                    # Extract nickname from links or text
                    name_match = re.search(r'nicName=([^&"]+)', name_html)
                    if name_match:
                        nicname = urllib.parse.unquote(name_match.group(1))
                    else:
                        nicname = cols[1].text.strip().split('(')[0].strip()
                    
                    try:
                        rank = int(rank_str)
                    except:
                        rank = rank_str
                        
                    try:
                        score = int(score_str.replace(',', ''))
                    except:
                        score = score_str
                        
                    rankings.append({
                        "rank": rank,
                        "nicname": nicname,
                        "score": score
                    })
        return jsonify({"success": True, "rankings": rankings})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

if __name__ == '__main__':
    # Ensure public folder exists
    os.makedirs('public', exist_ok=True)
    # Run server on port 5000
    app.run(host='0.0.0.0', port=5000, debug=True)
