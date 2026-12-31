// Dragonball RPG Random (DRR) Dashboard Frontend Logic

// UpBook{N}_Lv → Slot Number mapping (from PDATA1 array, 1-based index 1..69)
// 퓨전 각성(10:오지터, 17:사오공, 18:오천크스, 67:야무반)은 FUSION_AWAKENING_MAP에서 별도 표기
const UPBOOK_TO_SLOT = {
    1: 4,   // 천진반
    2: 6,   // 피콜로
    3: 32,  // 손오반
    4: 16,  // 어린손오반
    5: 5,   // 무천도사
    6: 2,   // 크리링
    7: 3,   // 야무치
    8: 17,  // 프리저
    9: 25,  // 셀
    11: 11, // 리쿰
    12: 13, // 버터
    13: 12, // 지스
    14: 10, // 굴드
    15: 14, // 기뉴
    16: 15, // 사탄
    19: 27, // 부르마
    20: 7,  // 라데츠
    21: 18, // 콜드대왕
    22: 19, // 네일
    23: 20, // 인조인간16호
    24: 21, // 인조인간19호
    25: 22, // 인조인간20호
    26: 45, // 자넨바
    27: 43, // 농부
    28: 1,  // 손오공
    29: 9,  // 베지터
    30: 28, // 야콩
    31: 54, // 브로리(약해진) (브로리(전설) 47번 폴백 겸용)
    32: 8,  // 내퍼
    33: 26, // 트랭크스(미래)
    34: 35, // 손오천
    35: 36, // 트랭크스(어린)
    36: 48, // 버독
    37: 49, // 타레스
    38: 33, // 도도리아
    39: 37, // 자봉(자붕)
    40: 38, // 쿠우라
    41: 44, // 인조인간13호
    42: 40, // 인조인간14호
    43: 39, // 인조인간15호
    44: 23, // 인조인간17호
    45: 24, // 인조인간18호
    46: 59, // 인조인간8호
    47: 29, // 데브라
    48: 30, // 바비디(비비디)
    49: 31, // 마인부우
    50: 41, // 우부
    51: 34, // 비델
    52: 42, // 타피온
    53: 46, // 블루장군
    54: 50, // 박테리안
    55: 51, // 우마왕
    56: 52, // 팡
    57: 53, // 하이야 드래곤
    58: 55, // 천사 아리
    59: 56, // 파이크한
    60: 57, // 베이비
    61: 58, // 리루도
    62: 60, // 심벌
    63: 61, // 유린
    64: 62, // 메탈 쿠우라
    65: 63, // 킹 베지터
    66: 64, // 로드 슬러그
    68: 65, // 블랙 오공
    69: 66  // 자마스
};

// 퓨전 각성 매핑 (슬롯 번호 → { name, upBookIdx })
const FUSION_AWAKENING_MAP = {
    1:  { name: '오지터', upBookIdx: 10 },   // 손오공
    9:  { name: '오지터', upBookIdx: 10 },   // 베지터
    15: { name: '사오공', upBookIdx: 17 },   // 사탄
    35: { name: '오천크스', upBookIdx: 18 }, // 손오천
    36: { name: '오천크스', upBookIdx: 18 }, // 트랭크스(어린)
    3:  { name: '야무반', upBookIdx: 67 },   // 야무치
    4:  { name: '야무반', upBookIdx: 67 }    // 천진반
};

// Reverse map: slot number → UpBook 1-based index (built automatically)
const SLOT_TO_UPBOOK = {};
for (const [upBookIdx, slotNum] of Object.entries(UPBOOK_TO_SLOT)) {
    SLOT_TO_UPBOOK[slotNum] = parseInt(upBookIdx);
}

// Character Maximum Speed Mapping Table
const MAX_SPEED_MAPPING = {
    '손오공': 10,
    '크리링': 13.5,
    '야무치': 4,
    '천진반': 4.5,
    '무천도사': 4.5,
    '피콜로': 5,
    '라데츠': 10,
    '내퍼': 6.7,
    '베지터': 16.7,
    '굴드': 5,
    '리쿰': 8.3,
    '지스': 10,
    '버터': 10,
    '기뉴': 20,
    '사탄': 5,
    '어린손오반': 16.7,
    '프리저': 10,
    '콜드대왕': 11.1,
    '네일': 5,
    '인조인간16호': 6.7,
    '인조인간19호': 6.7,
    '인조인간20호': 6.7,
    '인조인간17호': 16.7,
    '인조인간18호': 16.7,
    '셀': 16.7,
    '트랭크스(미래)': 14.3,
    '부르마': 3.3,
    '야콩': 11.1,
    '데브라': 8.3,
    '비비디': 6.7,
    '마인부우': 20,
    '손오반': 16.7,
    '도도리아': 6.25,
    '비델': 12.5,
    '손오천': 12.5,
    '트랭크스(어린)': 16.7,
    '자봉': 8.3,
    '쿠우라': 16.7,
    '인조인간15호': 16.7,
    '인조인간14호': 16.7,
    '우부': 10,
    '타피온': 12.5,
    '농부': 10,
    '인조인간13호': 20,
    '자넨바': 10,
    '블루장군': 10,
    '브로리(전설)': 20,
    '버독': 16.7,
    '타레스': 8.3,
    '박테리안': 5,
    '우마왕': 5,
    '팡': 12.5,
    '하야이드래곤': 10,
    '브로리(약해진)': 20,
    '아리': 10,
    '파이크한': 16.7,
    '베이비': 16.7,
    '리루도': 10,
    '인조인간8호': 10,
    '심벌': 8.3,
    '유린': 10
};

// Character ID Mapping Table
// Slot number to UI category mapping
const SLOT_CATEGORY_MAPPING = {
    43: 'basic',  // 농부
    51: 'basic',  // 우마왕
    44: 'detail', // 인조인간13호
    52: 'detail', // 팡
    45: 'equip',  // 자넨바
    53: 'equip',  // 하야이드래곤
    46: 'hell',   // 블루장군
    54: 'hell',   // 브로리(약해진)
    48: 'db',     // 버독
    55: 'db',     // 아리
    49: 'potion', // 타레스
    56: 'potion', // 파이크한
    50: 'other'   // 박테리안
};

// LINK_X to Character Name Mapping Table
const LINK_NAME_MAPPING = {
    1: '손오공',
    2: '크리링',
    3: '야무치',
    4: '천진반',
    5: '무천도사',
    6: '피콜로',
    7: '라데츠',
    8: '내퍼',
    9: '베지터',
    10: '굴드',
    11: '리쿰',
    12: '지스',
    13: '버터',
    14: '기뉴',
    15: '사탄',
    16: '어린손오반',
    17: '프리저',
    18: '콜드대왕',
    19: '네일',
    20: '인조인간16호',
    21: '인조인간19호',
    22: '인조인간20호',
    23: '인조인간17호',
    24: '인조인간18호',
    25: '셀',
    26: '트랭크스(미래)',
    27: '부르마',
    28: '야콩',
    29: '데브라',
    30: '비비디',
    31: '마인부우',
    32: '손오반',
    33: '도도리아',
    34: '비델',
    35: '손오천',
    36: '트랭크스(어린)',
    37: '자봉',
    38: '쿠우라',
    39: '인조인간15호',
    40: '인조인간14호',
    41: '우부',
    42: '타피온',
    43: '농부',
    44: '인조인간13호',
    45: '자넨바',
    46: '블루장군',
    47: '브로리(전설)',
    48: '버독',
    49: '타레스',
    50: '박테리안',
    51: '우마왕',
    52: '팡',
    53: '하야이드래곤',
    54: '브로리(약해진)',
    55: '아리',
    56: '파이크한',
    57: '베이비',
    58: '리루도',
    59: '인조인간8호',
    60: '심벌',
    61: '유린',
    62: '메탈 쿠우라',
    63: '킹 베지터',
    64: '로드 슬러그',
    65: '블랙 오공',
    66: '자마스',
    67: '보자크',
    68: '인조인간 21호',
    69: '랭커 케일',
    70: '케일'
};

// Friend ID to Name Mapping (캐릭터 슬롯과 번호가 다름)
const FRIEND_NAME_MAPPING = {};

// Base64 또는 일반 쉼표 구분 문자열을 숫자 배열로 변환하는 함수
function decodeSaveCode(base64Str) {
    if (!base64Str) return null;
    const trimmed = String(base64Str).trim();
    if (trimmed.includes(',')) {
        return trimmed.replace(/,$/, "").split(",").map(Number);
    }
    try {
        const binaryString = atob(trimmed);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        const text = new TextDecoder().decode(bytes);
        // 마지막 쉼표 제거 후 배열 변환
        return text.replace(/,$/, "").split(",").map(Number);
    } catch (e) {
        return trimmed.replace(/,$/, "").split(",").map(Number);
    }
}

// DATA1과 DATA2 배열을 크로스 체크하여 친구 이름을 특정하는 마스터 판정 함수
// ─── 보조 캐릭터 ID 매핑 테이블 (DATA1[38] 친구 / DATA1[56] 서포터 / DATA2[91] 피규어 / DATA2[13] 배낭) ───
const FRIEND_ID_MAPPING = {
    6: '나쁜 런치',
    11: '미이라',
    16: '황소Lv1',
    17: '황소Lv2',
    28: '자봉(변신)',
    29: '리쿰',
    30: '캡틴 기뉴',
    41: '초사이어인 - 라데츠',
    42: '셀 2단계',
    43: '셀 완전체',
    52: '마인부우(악)',
    53: '마인부우(선)',
    54: '슈퍼 부우',
    65: '초사이어인 - 손오반',
    66: '초사이어인 - 미래 트랭크스',
    67: '키드 부우',
    78: '메탈 쿠우라',
    87: '초사이어인 - 손오천',
    89: '인조인간 슈퍼 13호',
    100: '힐데건',
    103: '마인부우(약해진)',
    112: '쟈넨바',
    113: '쟈넨바[변신]',
    114: '슈퍼 쟈넨바',
    117: '셀 완전체(약해진)',
    118: '보자크 - 노멀',
    119: '보자크 - 풀파워',
    120: '오천크스 - 노멀',
    121: '오천크스 - 초사이어인',
    122: '오천크스 - 초사이어인3',
    123: '키드부우(약해진)',
    124: '메탈 쿠우라(약해진)',
    125: '오지터 - 노멀',
    126: '오지터 - 초싸1',
    127: '오지터 - 초싸2',
    128: '오지터 - 초싸3',
    129: '베지트',
    130: '초싸1 베지트'
};

const SUPPORTER_ID_MAPPING = {
    5: '익룡',
    6: '늑대개',
    8: '프리져 - 1단계',
    11: '프리져 - 2단계',
    12: '프리져 - 3단계',
    13: '프리져 - 4단계',
    14: '프리져 - 5단계',
    25: '마이',
    30: '부르마',
    51: '쿠우라 - 1단계',
    54: '쿠우라 - 4단계',
    64: '힐데건 - 1단계',
    66: '오천크스 - 2단계',
    71: '오지터 - 1단계',
    72: '오지터 - 2단계',
    73: '오지터 - 3단계',
    74: '베지트'
};

const FIGURE_ID_MAPPING = {
    1: 'No.10 캐터피',
    6: 'No.??? 아머드 뮤츠',
    8: 'No.146 파이어',
    9: 'No.145 썬더',
    10: 'No.143 잠만보',
    17: 'No.487 기라티나',
    18: 'No.493 아르세우스'
};

const BAG_SKIN_ID_MAPPING = {
    1: '배낭 (기본형)',
    11: '배낭 (보더 콜리)',
    12: '배낭 (분홍 여우)',
    14: '배낭 (코끼리)',
    16: '배낭 (분홍여우 성체)',
    17: '배낭 (현무)',
    18: '배낭 (주작)',
    22: '배낭 (블루 드래곤)',
    27: '배낭 (홍염검 판다)',
    31: '배낭 (메탈 드래곤)',
    34: '배낭 (2025년 미믹)',
    37: '배낭 (좀비 워리어)',
    38: '배낭 (데몬 메이지)',
    39: '배낭 (데몬 마왕)',
    41: '배낭 (은하계 요정 Lv1)'
};

function getSupporterName(id) {
    const n = parseInt(id) || 0;
    if (n <= 0) return '-';
    return SUPPORTER_ID_MAPPING[n] || `서포터 #${n}`;
}

function getFigureName(id) {
    const n = parseInt(id) || 0;
    if (n <= 0) return '-';
    return FIGURE_ID_MAPPING[n] || `피규어 #${n}`;
}

function getBagSkinName(id) {
    const n = parseInt(id) || 0;
    if (n <= 0) return '-';
    return BAG_SKIN_ID_MAPPING[n] || `배낭 #${n}`;
}

function identifyFriendCharacter(data1Code, data2Code, serverCachedName = '') {
    const d1 = decodeSaveCode(data1Code);
    const d2 = decodeSaveCode(data2Code);
    
    if (!d1 || !d2) return serverCachedName || "친구";

    // 1. 실제 친구 유닛 ID (DATA1[38]) 직접 매핑 (가장 정확)
    const friendUnitId = d1.length > 38 ? (Number(d1[38]) || 0) : 0;
    if (friendUnitId > 0 && FRIEND_ID_MAPPING[friendUnitId]) {
        return FRIEND_ID_MAPPING[friendUnitId];
    }

    // 2. 서버 GetLog 캐시 이름이 있으면 우선 사용
    if (serverCachedName) {
        return serverCachedName;
    }

    // 3. 미매핑 친구 ID가 있으면 번호라도 표시 (기존 추측 폴백 포함)
    const has1363 = d2.slice(12, 25).some(val => {
        const vStr = String(val);
        return vStr === "1363" || vStr.includes("13;6");
    });

    if (has1363) {
        const fStr = d1.length > 52 ? Number(d1[52]) || 0 : 0;
        const fAgi = d1.length > 53 ? Number(d1[53]) || 0 : 0;
        const fInt = d1.length > 54 ? Number(d1[54]) || 0 : 0;
        const maxStat = Math.max(fStr, fAgi, fInt);
        if (maxStat >= 1000000) return "메탈 쿠우라(약해진)";
        const has1460 = d2.slice(12, 25).some(val => String(val) === "1460");
        if (has1460) return "키드부우(약해진)";
        if (d1[16] === 19001) return "마인부우(약해진)";
    }

    return friendUnitId > 0 ? `친구 #${friendUnitId}` : "친구";
}

// Determine Star Grade (성급) based on 0-based index value
function getStarGrade(val) {
    const v = parseInt(val) || 0;
    if (v <= 0) return '-';
    
    // Group ranges (each has 8 steps: 1 to 8)
    const grades = [
        { name: '노멀', min: 1, max: 8 },
        { name: '녹색', min: 9, max: 16 },
        { name: '청색', min: 17, max: 24 },
        { name: '퍼플', min: 25, max: 32 },
        { name: '레드', min: 33, max: 40 },
        { name: '닼레', min: 41, max: 48 }
    ];
    
    for (const g of grades) {
        if (v >= g.min && v <= g.max) {
            const level = v - g.min + 1;
            return `${g.name} ${level}`;
        }
    }
    return `레벨 ${v}`; // Fallback if it exceeds 48
}

// Item ID to Name and Color Mapping Table
const ITEM_MAPPING = {
    120:  { name: '야무치의 이빨', color: 'standard' },
    214: { name: '골드 프테라대장의 갑옷', color: 'standard' },
    239: { name: '야무차 아뮬렛', color: 'standard' },
    261: { name: '거북도사의 증표Lv1', color: 'standard' },
    276:  { name: '사과파이', color: 'standard' },
    279:  { name: '로봇오룡의 철팔대', color: 'standard' },
    473: { name: '야지로베의 상급반지', color: 'standard' },
    496:  { name: '피콜로 장갑', color: 'standard' },
    501: { name: '마봉파 밥통', color: 'standard' },
    523: { name: '카린의 증표Lv1', color: 'standard' },
    524:  { name: '피콜로의 두건', color: 'standard' },
    525:  { name: '빨간 공룡의 가죽', color: 'standard' },
    528:  { name: '선두콩', color: 'standard' },
    533:  { name: '드래곤볼[1성구]', color: 'standard' },
    534:  { name: '드래곤볼[2성구]', color: 'standard' },
    535:  { name: '드래곤볼[3성구]', color: 'standard' },
    536:  { name: '드래곤볼[4성구]', color: 'standard' },
    537:  { name: '드래곤볼[5성구]', color: 'standard' },
    538:  { name: '드래곤볼[6성구]', color: 'standard' },
    539:  { name: '드래곤볼[7성구]', color: 'standard' },
    540: { name: '드래곤볼[1~6성구]', color: 'cyan' },
    541: { name: '드래곤볼[7성구 세트]', color: 'standard' },
    542:  { name: '드래곤볼 탐지기', color: 'standard' },
    543: { name: '브루마의 팬티', color: 'standard' },
    547:  { name: '바바의 1관문[칭호]', color: 'standard' },
    548:  { name: '바바의 2관문[칭호]', color: 'standard' },
    549:  { name: '바바의 3관문[칭호]', color: 'standard' },
    550:  { name: '바바의 4관문[칭호]', color: 'standard' },
    551:  { name: '바바의 5관문[칭호]', color: 'standard' },
    552: { name: '라데츠의 사이어인갑옷', color: 'standard' },
    553:  { name: '라데츠의 다리띠', color: 'standard' },
    554: { name: '라데츠의 장갑', color: 'standard' },
    557: { name: '재배맨A의 눈물', color: 'standard' },
    558: { name: '재배맨B의 눈물', color: 'standard' },
    559: { name: '재배맨C의 눈물', color: 'standard' },
    561: { name: '재배맨의 눈물', color: 'standard' },
    562:  { name: '바바의 인정[칭호]', color: 'standard' },
    563: { name: '내퍼의 사이어인갑옷', color: 'standard' },
    565: { name: '부셔진 스카우트 조각A', color: 'standard' },
    566: { name: '부셔진 스카우트 조각B', color: 'standard' },
    567: { name: '부셔진 스카우트 조각C', color: 'standard' },
    569: { name: '기원참[스킬북]', color: 'cyan' },
    575: { name: '베지터의 장갑', color: 'standard' },
    576: { name: '베지터의 신발', color: 'standard' },
    577:  { name: '손오공의 추억', color: 'standard' },
    584:  { name: '모험의 물약', color: 'standard' },
    586: { name: '스카우트[기본형]', color: 'standard' },
    587:  { name: '약한자 괴롭히는[칭호]', color: 'standard' },
    588:  { name: '레드 리본군 격퇴[칭호]', color: 'standard' },
    589: { name: '재배맨S 퇴치[칭호]', color: 'gold' },
    590:  { name: '초급자 신발', color: 'standard' },
    597: { name: '피콜로 군단 격퇴[칭호]', color: 'gold' },
    598:  { name: '카린의증표Lv1', color: 'standard' },
    599:  { name: '카린의 증표Lv2 조합서', color: 'standard' },
    600:  { name: '카린의증표Lv2', color: 'standard' },
    601:  { name: '카린의 증표Lv3 조합서', color: 'standard' },
    602:  { name: '카린의증표Lv3', color: 'standard' },
    603:  { name: '카린의 증표Lv4 조합서', color: 'standard' },
    604:  { name: '카린의증표Lv4', color: 'standard' },
    605:  { name: '카린의 증표Lv5 조합서', color: 'standard' },
    606:  { name: '카린의 증표Lv5', color: 'standard' },
    607:  { name: '카린의 증표Lv6 조합서', color: 'standard' },
    608:  { name: '카린의 증표Lv6', color: 'standard' },
    609:  { name: '카린의 증표Lv7 조합서', color: 'standard' },
    610:  { name: '카린의 증표Lv7', color: 'standard' },
    611:  { name: '카린의 증표Lv8 조합서', color: 'standard' },
    612:  { name: '카린의 증표Lv8', color: 'standard' },
    613:  { name: '카린의 증표Lv9 조합서', color: 'standard' },
    614:  { name: '카린의 증표Lv9', color: 'standard' },
    615:  { name: '카린의 증표Lv10 조합서', color: 'standard' },
    616:  { name: '카린의 증표Lv10', color: 'standard' },
    617:  { name: '카린의 증표Lv11 조합서', color: 'standard' },
    618:  { name: '카린의 증표Lv11', color: 'standard' },
    619:  { name: '카린의 증표Lv12 조합서', color: 'standard' },
    620:  { name: '카린의 증표Lv12', color: 'standard' },
    626: { name: '지구 지킴이LV1[칭호]', color: 'gold' },
    627: { name: '지구의 강자 조합서', color: 'standard' },
    629: { name: '스카우트[강화] 조합서', color: 'standard' },
    630: { name: '스카우트[강화]', color: 'standard' },
    635:  { name: '오자루의 꼬리', color: 'standard' },
    637:  { name: '나메크성인의 물약', color: 'standard' },
    641:  { name: '굴드의 신발', color: 'standard' },
    645:  { name: '리쿰의 장갑', color: 'standard' },
    647: { name: '버터의 사이어인갑옷', color: 'standard' },
    648: { name: '버터의 사이어인각반', color: 'standard' },
    650:  { name: '지스의 눈물', color: 'standard' },
    651: { name: '기뉴의 사이어인갑옷', color: 'standard' },
    652:  { name: '기뉴 격퇴[칭호]', color: 'standard' },
    653: { name: '프리저의 스카우트', color: 'standard' },
    654:  { name: '프리저의 꼬리', color: 'standard' },
    655: { name: '프리저 격퇴[칭호]', color: 'gold' },
    685:  { name: '나메크행성의 추억', color: 'standard' },
    701:  { name: '프리저의 분노[완제품][칭호]', color: 'standard' },
    703:  { name: '나메크행성 파괴자[칭호]', color: 'standard' },
    704: { name: '메카 프리저의 눈물', color: 'standard' },
    705: { name: '콜드대왕의 사이어인각반', color: 'standard' },
    706:  { name: '메카 프리저의 조각', color: 'standard' },
    707:  { name: '콜드대왕의 뿔', color: 'standard' },
    708:  { name: '기계 물약', color: 'standard' },
    718: { name: '프리저 킬러[칭호]', color: 'gold' },
    719: { name: '프리저의 꼬리Lv2', color: 'standard' },
    720: { name: '프리저의 구슬조각', color: 'standard' },
    722: { name: '브루마의 스카우트', color: 'standard' },
    723:  { name: '셀의 꼬리', color: 'standard' },
    724:  { name: '셀 완전체 격퇴[칭호]', color: 'standard' },
    735:  { name: '신 낭아풍풍권Lv3[스킬북]', color: 'standard' },
    736: { name: '태양권Lv3[스킬북]', color: 'cyan' },
    745: { name: '인조인간들의 추억', color: 'standard' },
    747:  { name: '인조인간 저지 [칭호]', color: 'standard' },
    778:  { name: '셀의 점퍼[세트]', color: 'standard' },
    781: { name: '바비디의 지팡이', color: 'standard' },
    784: { name: '데브라의 갑옷', color: 'standard' },
    785:  { name: '마인의 물약', color: 'standard' },
    791: { name: '마인부우의 갑옷[세트]', color: 'cyan' },
    792: { name: '마인부우의 장갑[세트]', color: 'cyan' },
    793: { name: '마인부우의 바지[세트]', color: 'cyan' },
    794: { name: '이블부우의 갑옷[세트]', color: 'cyan' },
    795: { name: '이블부우의 장갑[세트]', color: 'cyan' },
    796: { name: '이블부우의 바지[세트]', color: 'cyan' },
    829: { name: '마인부우 조우자[칭호]', color: 'gold' },
    830:  { name: '인조인간 18호의 팬티', color: 'standard' },
    831:  { name: '치치의 팬티', color: 'standard' },
    832:  { name: '런치의 팬티', color: 'standard' },
    833: { name: '오룡의 팬티 컬렉션', color: 'standard' },
    834:  { name: '오룡의 팬티 컬렉션 조합서', color: 'standard' },
    836:  { name: '마인부우의 사탕', color: 'standard' },
    838: { name: '마조의 힘[스킬북]', color: 'cyan' },
    841: { name: '체인지 공포 강화[스킬북]', color: 'cyan' },
    843: { name: '콜드대왕의 근력[스킬북]', color: 'cyan' },
    844: { name: '파이널 혼신 펀치[스킬북]', color: 'cyan' },
    845: { name: '전신 트레이닝Lv4[스킬북]', color: 'cyan' },
    846:  { name: '마인부우의 신발', color: 'standard' },
    850: { name: '무차별 펀치[스킬북]', color: 'cyan' },
    851: { name: '라데츠의 격분[스킬북]', color: 'cyan' },
    853:  { name: '레드 스톤', color: 'standard' },
    854:  { name: '그린 스톤', color: 'standard' },
    855:  { name: '블루 스톤', color: 'standard' },
    878: { name: '키드부우 웃음[칭호]', color: 'gold' },
    879:  { name: '키드부우의 사탕', color: 'standard' },
    880:  { name: '키드부우의 신발', color: 'standard' },
    887: { name: '마인부우 개과천선[칭호]', color: 'gold' },
    890: { name: '셀 스톤 조합서', color: 'standard' },
    891:  { name: '셀 스톤', color: 'standard' },
    892: { name: '아름다운 포즈[스킬북]', color: 'cyan' },
    893: { name: '슈퍼부우의 갑옷[세트]', color: 'cyan' },
    894: { name: '슈퍼부우의 장갑[세트]', color: 'cyan' },
    895: { name: '슈퍼부우의 바지[세트]', color: 'cyan' },
    897:  { name: '이블부우 스톤', color: 'standard' },
    898: { name: '키드부우의 이빨', color: 'standard' },
    899:  { name: '키드부우의 손톱', color: 'standard' },
    900: { name: '키드부우의 가죽', color: 'standard' },
    904:  { name: '키드부우의 갑옷[세트]', color: 'standard' },
    905:  { name: '키드부우의 장갑[세트]', color: 'standard' },
    906: { name: '키드부우의 바지[세트]', color: 'cyan' },
    908: { name: '슈퍼부우 스톤', color: 'standard' },
    910: { name: '기념 주화[Event]', color: 'standard' },
    911: { name: '마인부우의 물약', color: 'standard' },
    917: { name: '키드부우 환생[칭호]', color: 'gold' },
    918:  { name: '평화의 물약', color: 'standard' },
    921:  { name: '각성책:천진반', color: 'standard' },
    922: { name: '학선인의 지팡이', color: 'standard' },
    923: { name: '탐험일지-학선인 조합서', color: 'standard' },
    925: { name: '우주 헬멧', color: 'standard' },
    929: { name: '탐험일지-로드 슬러그 조합서', color: 'standard' },
    930: { name: '탐험일지-로드 슬러그', color: 'standard' },
    932:  { name: '쿠우라의 갑옷[세트]', color: 'standard' },
    933:  { name: '쿠우라의 각반[세트]', color: 'standard' },
    934:  { name: '쿠우라의 장갑[세트]', color: 'standard' },
    935: { name: '변신한 쿠우라의 갑옷[세트]', color: 'cyan' },
    936: { name: '변신한 쿠우라의 각반[세트]', color: 'cyan' },
    937: { name: '변신한 쿠우라의 장갑[세트]', color: 'cyan' },
    939: { name: '쿠우라 스톤', color: 'standard' },
    940: { name: '메탈쿠우라의 이빨', color: 'standard' },
    941:  { name: '메탈쿠우라의 가죽', color: 'standard' },
    942:  { name: '메탈쿠우라의 손톱', color: 'standard' },
    944: { name: '메탈쿠우라의 각반 조합서', color: 'standard' },
    946: { name: '메탈쿠우라의 갑옷[세트]', color: 'cyan' },
    947: { name: '메탈쿠우라의 각반[세트]', color: 'cyan' },
    948: { name: '메탈쿠우라의 장갑[세트]', color: 'cyan' },
    950: { name: '용기 함성[스킬북]', color: 'cyan' },
    952: { name: '기념 주화V2[Event]', color: 'standard' },
    955: { name: '메탈쿠우라의 발악[칭호]', color: 'gold' },
    957: { name: '메탈쿠우라의 발', color: 'standard' },
    967: { name: '키드부우의 혼', color: 'standard' },
    968: { name: '메탈쿠우라의 혼', color: 'standard' },
    999:  { name: '새로운 시작[칭호]', color: 'purple' },
    1000: { name: '학습의 물약', color: 'standard' },
    1004: { name: '셀 퍼펙트의 신발', color: 'standard' },
    1005: { name: '각성책:무천도사', color: 'purple' },
    1006: { name: '각성책:크리링', color: 'purple' },
    1007: { name: '각성책:야무치', color: 'standard' },
    1008: { name: '각성책:프리저', color: 'purple' },
    1009: { name: '각성책:셀', color: 'purple' },
    1010: { name: '인조인간14호의 자신감[칭호]', color: 'gold' },
    1011: { name: '인조인간14호의 칩', color: 'standard' },
    1012: { name: '인조인간의 신발', color: 'standard' },
    1013: { name: '인조인간 슈퍼 13호의 이빨', color: 'standard' },
    1014: { name: '인조인간 슈퍼 13호의 손', color: 'standard' },
    1015: { name: '인조인간 슈퍼 13호의 가죽', color: 'standard' },
    1018: { name: '인조인간 슈퍼 13호의 각반 조합서', color: 'standard' },
    1019: { name: '인조인간 스톤', color: 'standard' },
    1020: { name: '인조인간 슈퍼 13호의 갑옷[세트]', color: 'cyan' },
    1021: { name: '인조인간 슈퍼 13호의 장갑[세트]', color: 'cyan' },
    1022: { name: '인조인간 슈퍼 13호의 각반[세트]', color: 'cyan' },
    1023: { name: '고급 인조인간의 갑옷[세트]', color: 'standard' },
    1024: { name: '고급 인조인간의 바지[세트]', color: 'standard' },
    1025: { name: '고급 인조인간의 장갑[세트]', color: 'standard' },
    1027: { name: '나메크 드래곤볼[1성구]', color: 'standard' },
    1028: { name: '나메크 드래곤볼[2성구]', color: 'standard' },
    1029: { name: '나메크 드래곤볼[3성구]', color: 'standard' },
    1030: { name: '나메크 드래곤볼[4성구]', color: 'standard' },
    1031: { name: '나메크 드래곤볼[5성구]', color: 'standard' },
    1032: { name: '나메크 드래곤볼[6성구]', color: 'standard' },
    1033: { name: '나메크 드래곤볼[7성구]', color: 'standard' },
    1034: { name: '나메크 드래곤볼[1~6성구]', color: 'cyan' },
    1035: { name: '나메크 드래곤볼[7성구 세트]', color: 'standard' },
    1036: { name: '지구인의 생명', color: 'blue' },
    1037: { name: '중급자 신발', color: 'standard' },
    1039: { name: '드래곤볼 탐지기Lv2', color: 'standard' },
    1040: { name: '각성책:리쿰', color: 'purple' },
    1041: { name: '각성책:버터', color: 'purple' },
    1042: { name: '각성책:지스', color: 'standard' },
    1043: { name: '각성책:굴드', color: 'standard' },
    1044: { name: '각성책:캡틴 기뉴', color: 'purple' },
    1045: { name: '학습의 물약Lv2', color: 'standard' },
    1046: { name: '인조 물약', color: 'standard' },
    1056: { name: '평화의 증표Lv21', color: 'standard' },
    1080: { name: '인조인간 슈퍼 17호의 이빨', color: 'standard' },
    1081: { name: '인조인간 슈퍼 17호의 손', color: 'standard' },
    1082: { name: '인조인간 슈퍼 17호의 가죽', color: 'standard' },
    1086: { name: '인조인간 슈퍼 17호의 갑옷[세트]', color: 'cyan' },
    1087: { name: '인조인간 슈퍼 17호의 장갑[세트]', color: 'cyan' },
    1088: { name: '인조인간 슈퍼 17호의 각반[세트]', color: 'cyan' },
    1089: { name: '인조인간 슈퍼 13호의 혼', color: 'standard' },
    1090: { name: '용권[스킬북] 조합서', color: 'cyan' },
    1091: { name: '분노의 보석', color: 'standard' },
    1092: { name: '용권[스킬북]', color: 'standard' },
    1093: { name: '각성책:미스터 사탄', color: 'purple' },
    1094: { name: '명절 선물세트[Event]', color: 'standard' },
    1095: { name: '타임캡슐 우주선Lv1', color: 'standard' },
    1096: { name: '사오공의 낡은 여의봉[유물]', color: 'gold' },
    1097: { name: '사오공의 낡은 도복[유물]', color: 'gold' },
    1098: { name: '사오공의 여의봉 [유물]', color: 'blue' },
    1099: { name: '사오공의 도복 [유물]', color: 'blue' },
    1100: { name: '시간의 보석', color: 'gold' },
    1103: { name: '인조인간 슈퍼 17호의 혼', color: 'standard' },
    1104: { name: '쟈넨바의 이빨', color: 'standard' },
    1105: { name: '쟈넨바의 손', color: 'standard' },
    1106: { name: '쟈넨바의 가죽', color: 'standard' },
    1110: { name: '쟈넨바의 갑옷[세트]', color: 'cyan' },
    1111: { name: '쟈넨바의 각반[세트]', color: 'cyan' },
    1112: { name: '쟈넨바의 장갑[세트]', color: 'cyan' },
    1113: { name: '변신한 쟈넨바의 이빨', color: 'standard' },
    1114: { name: '변신한 쟈넨바의 손', color: 'standard' },
    1115: { name: '변신한 쟈넨바의 가죽', color: 'standard' },
    1119: { name: '변신한 쟈넨바의 갑옷[세트]', color: 'purple' },
    1120: { name: '변신한 쟈넨바의 각반[세트]', color: 'cyan' },
    1121: { name: '변신한 쟈넨바의 장갑[세트]', color: 'cyan' },
    1124: { name: '마인부우(약해진) 소환피리', color: 'standard' },
    1125: { name: '변화의 물약', color: 'standard' },
    1126: { name: '변화의 물약Lv2', color: 'standard' },
    1127: { name: '사오공의 가방[유물]', color: 'gold' },
    1128: { name: '변신한 쟈넨바의 힘 조합서', color: 'standard' },
    1129: { name: '변신한 쟈넨바의 힘[고유]', color: 'standard' },
    1130: { name: '파이널 익스플로전[스킬북]', color: 'cyan' },
    1131: { name: '부르마의 기술력[스킬북]', color: 'cyan' },
    1132: { name: '발전의 증표Lv7', color: 'standard' },
    1133: { name: '퓨전책:사오공', color: 'standard' },
    1134: { name: '퓨전책:오천크스', color: 'standard' },
    1135: { name: '각성책:부르마', color: 'standard' },
    1136: { name: '각성책:라데츠', color: 'standard' },
    1137: { name: '발전의 증표Lv12', color: 'standard' },
    1138: { name: '발전의 증표Lv13', color: 'standard' },
    1139: { name: '발전의 증표Lv14', color: 'standard' },
    1140: { name: '발전의 증표Lv15', color: 'standard' },
    1141: { name: '발전의 증표Lv16', color: 'standard' },
    1142: { name: '발전의 증표Lv17', color: 'standard' },
    1143: { name: '발전의 증표Lv18', color: 'standard' },
    1144: { name: '발전의 증표Lv19', color: 'standard' },
    1145: { name: '발전의 증표Lv20', color: 'standard' },
    1146: { name: '발전의 증표Lv21', color: 'standard' },
    1147: { name: '발전의 증표Lv22', color: 'standard' },
    1148: { name: '발전의 증표Lv23', color: 'standard' },
    1149: { name: '발전의 증표Lv24', color: 'standard' },
    1150: { name: '발전의 증표Lv25', color: 'standard' },
    1151: { name: '발전의 증표Lv26', color: 'standard' },
    1152: { name: '발전의 증표Lv27', color: 'standard' },
    1153: { name: '발전의 증표Lv28', color: 'standard' },
    1154: { name: '발전의 증표Lv29', color: 'standard' },
    1155: { name: '발전의 증표Lv30', color: 'standard' },
    1156: { name: '발전의 증표Lv31', color: 'standard' },
    1157: { name: '발전의 증표Lv32', color: 'standard' },
    1158: { name: '발전의 증표Lv33', color: 'standard' },
    1159: { name: '낡은 손오반의 모자[유물]', color: 'purple' },
    1160: { name: '손오반의 모자[유물]', color: 'purple' },
    1161: { name: '여성용 리본[유물]', color: 'purple' },
    1162: { name: '부르마의 토끼띠[유물]', color: 'purple' },
    1163: { name: '개발용 헬멧[유물]', color: 'green' },
    1165: { name: '어둠의 물약', color: 'standard' },
    1166: { name: '어둠의 물약Lv2', color: 'standard' },
    1167: { name: '발전된 신발', color: 'standard' },
    1168: { name: '컴퓨터 부품', color: 'standard' },
    1169: { name: '기계식 신발', color: 'standard' },
    1170: { name: '각성책:콜드대왕', color: 'purple' },
    1171: { name: '각성책:네일', color: 'purple' },
    1172: { name: '각성책:인조인간 16호', color: 'purple' },
    1173: { name: '각성책:인조인간 19호', color: 'purple' },
    1174: { name: '각성책:인조인간 20호', color: 'purple' },
    1175: { name: '탐험일지-닥터 위로 조합서', color: 'standard' },
    1176: { name: '탐험일지-닥터 위로', color: 'standard' },
    1177: { name: '브로리의 힘 조합서', color: 'standard' },
    1178: { name: '오천크스의 낡은 수련팔찌[유물]', color: 'gold' },
    1179: { name: '오천크스의 수련팔찌 [유물]', color: 'blue' },
    1181: { name: '오천크스의 갑옷 [유물]', color: 'blue' },
    1182: { name: '오천크스의 가방 [유물]', color: 'blue' },
    1183: { name: '타임캡슐 우주선Lv2', color: 'standard' },
    1184: { name: '브로리의 힘[고유]', color: 'gold' },
    1185: { name: '브로리의 분노', color: 'standard' },
    1186: { name: '전신 트레이닝Lv5[스킬북]', color: 'cyan' },
    1187: { name: '인조인간 슈퍼 13호의 오만 [칭호]', color: 'blue' },
    1188: { name: '인조인간 슈퍼 13호의 칩', color: 'standard' },
    1189: { name: '인조인간의 고급 신발', color: 'standard' },
    1190: { name: '브로리의 분노Lv2', color: 'gold' },
    1191: { name: '브로리의 힘Lv2 조합서', color: 'standard' },
    1192: { name: '브로리의 힘Lv2[고유]', color: 'gold' },
    1193: { name: '개발용 헬멧[+1]', color: 'green' },
    1194: { name: '개발용 헬멧 +2[유물]', color: 'gold' },
    1196: { name: '힐데건 소환장치', color: 'standard' },
    1198: { name: '각성책:쟈넨바', color: 'purple' },
    1199: { name: '자넨바의 낡은 팔찌', color: 'standard' },
    1200: { name: '쟈넨바의 낡은 신발[유물]', color: 'gold' },
    1201: { name: '쟈넨바의 팔찌[유물]', color: 'gold' },
    1202: { name: '쟈넨바의 신발[유물]', color: 'gold' },
    1203: { name: '쟈넨바의 보석[유물]', color: 'gold' },
    1204: { name: '타임캡슐 우주선Lv3', color: 'standard' },
    1205: { name: '나무꾼의 물약', color: 'standard' },
    1206: { name: '브로리의 분노Lv3', color: 'standard' },
    1208: { name: '브로리의 힘Lv3[고유]', color: 'purple' },
    1303: { name: '총든농부의 산탄총', color: 'standard' },
    1331: { name: '방심의 라데츠의 팔찌', color: 'standard' },
    1332: { name: '방심의 라데츠의 갑옷', color: 'standard' },
    1336: { name: '공포에 질린 크리링의 팔찌', color: 'standard' },
    1338: { name: '공포에 질린 크리링의 무구', color: 'standard' },
    1346: { name: '사이어인 왕자 베지터 팔찌', color: 'standard' },
    1347: { name: '사이어인 왕자 베지터 갑옷', color: 'standard' },
    1348: { name: '사이어인 왕자 베지터 무구', color: 'standard' },
    1349: { name: '사이어인 왕자 베지터 마스크', color: 'cyan' },
    1350: { name: '자봉 파워업 아이템', color: 'cyan' },
    1351: { name: '각성책:농부', color: 'standard' },
    1352: { name: '타임캡슐 우주선Lv4', color: 'cyan' },
    1353: { name: '자넨바의 낡은 팔찌 Lv2', color: 'standard' },
    1354: { name: '쟈넨바의 낡은 신발Lv2[유물]', color: 'gold' },
    1355: { name: '쟈넨바의 팔찌Lv2[유물]', color: 'gold' },
    1356: { name: '쟈넨바의 신발Lv2[유물]', color: 'gold' },
    1357: { name: '쟈넨바의 보석Lv2[유물]', color: 'gold' },
    1358: { name: '크리스마스 상자[Event]', color: 'cyan' },
    1359: { name: '떡국[Event]', color: 'cyan' },
    1360: { name: '브로리의 슬픔', color: 'standard' },
    1362: { name: '브로리의 힘Lv4[고유]', color: 'purple' },
    1363: { name: '약탈꾼의 물약', color: 'standard' },
    1364: { name: '변화의 보석', color: 'standard' },
    1365: { name: '헬타임캡슐 우주선Lv1', color: 'cyan' },
    1366: { name: '키드부우(약해진) 소환피리', color: 'cyan' },
    1367: { name: '골든 프리저[조각]', color: 'standard' },
    1368: { name: '개발용 헬멧 +3[유물]', color: 'gold' },
    1369: { name: '개발용 헬멧 +4[유물]', color: 'gold' },
    1370: { name: '초사이어인4 - 손오공[조각]', color: 'standard' },
    1371: { name: '각성책:카카로트', color: 'standard' },
    1372: { name: '초사이어인 로제 - 라데츠[조각]', color: 'standard' },
    1373: { name: '베이비의 반지[유물]', color: 'gold' },
    1374: { name: '베이비의 신발[유물]', color: 'gold' },
    1375: { name: '베이비의 보석[유물]', color: 'gold' },
    1376: { name: '블루 하이야드래곤 소환장치', color: 'standard' },
    1377: { name: '알 수 없는 캐릭터[조각]', color: 'standard' },
    1378: { name: '오지터[조각]', color: 'standard' },
    1379: { name: '사오공[조각]', color: 'standard' },
    1380: { name: '오천크스[조각]', color: 'purple' },
    1381: { name: '그림자 물약', color: 'standard' },
    1382: { name: '자연의 물약', color: 'standard' },
    1383: { name: '진화의 증표 Lv1', color: 'purple' },
    1384: { name: '진화의 증표 Lv2', color: 'purple' },
    1385: { name: '진화의 증표 Lv3', color: 'purple' },
    1386: { name: '진화의 증표 Lv4', color: 'purple' },
    1387: { name: '진화의 증표 Lv5', color: 'purple' },
    1388: { name: '진화의 증표 Lv6', color: 'purple' },
    1389: { name: '진화의 증표 Lv7', color: 'purple' },
    1390: { name: '진화의 증표 Lv8', color: 'purple' },
    1391: { name: '진화의 증표 Lv9', color: 'purple' },
    1392: { name: '진화의 증표 Lv10', color: 'purple' },
    1393: { name: '진화의 증표 Lv11', color: 'purple' },
    1394: { name: '진화의 증표 Lv12', color: 'purple' },
    1395: { name: '진화의 증표 Lv13', color: 'purple' },
    1396: { name: '진화의 증표 Lv14', color: 'purple' },
    1397: { name: '진화의 증표 Lv15', color: 'purple' },
    1398: { name: '진화의 증표 Lv16', color: 'purple' },
    1399: { name: '진화의 증표 Lv17', color: 'purple' },
    1400: { name: '진화의 증표 Lv18', color: 'purple' },
    1401: { name: '진화의 증표 Lv19', color: 'purple' },
    1402: { name: '진화의 증표 Lv20', color: 'purple' },
    1403: { name: '진화의 증표 Lv21', color: 'purple' },
    1404: { name: '진화의 증표 Lv22', color: 'purple' },
    1406: { name: '진화의 증표Lv24', color: 'standard' },
    1407: { name: '진화의 증표Lv25', color: 'standard' },
    1408: { name: '진화의 증표Lv26', color: 'standard' },
    1409: { name: '진화의 증표Lv27', color: 'standard' },
    1414: { name: '진화의 증표Lv32', color: 'standard' },
    1415: { name: '진화의 증표Lv33', color: 'standard' },
    1427: { name: '영웅의 증표 Lv1', color: 'purple' },
    1428: { name: '영웅의 증표 Lv2', color: 'purple' },
    1429: { name: '영웅의 증표 Lv3', color: 'purple' },
    1430: { name: '영웅의 증표 Lv4', color: 'purple' },
    1431: { name: '영웅의 증표 Lv5', color: 'purple' },
    1432: { name: '영웅의 증표 Lv6', color: 'purple' },
    1433: { name: '영웅의 증표 Lv7', color: 'purple' },
    1434: { name: '영웅의 증표 Lv8', color: 'purple' },
    1435: { name: '영웅의 증표 Lv9', color: 'purple' },
    1436: { name: '영웅의 증표 Lv10', color: 'purple' },
    1437: { name: '영웅의 증표 Lv11', color: 'purple' },
    1438: { name: '영웅의 증표 Lv12', color: 'purple' },
    1439: { name: '영웅의 증표 Lv13', color: 'purple' },
    1440: { name: '영웅의 증표 Lv14', color: 'purple' },
    1441: { name: '영웅의 증표 Lv15', color: 'purple' },
    1442: { name: '영웅의 증표 Lv16', color: 'purple' },
    1443: { name: '영웅의 증표 Lv17', color: 'purple' },
    1444: { name: '영웅의 증표 Lv18', color: 'purple' },
    1445: { name: '영웅의 증표 Lv19', color: 'purple' },
    1446: { name: '영웅의 증표 Lv20', color: 'purple' },
    1447: { name: '영웅의 증표 Lv21', color: 'purple' },
    1448: { name: '영웅의 증표 Lv22', color: 'purple' },
    1449: { name: '힐데건 성충 소환장치', color: 'cyan' },
    1450: { name: '무차별 폭행[스킬북]', color: 'standard' },
    1452: { name: '전신 트레이닝MAX[스킬북]', color: 'standard' },
    1454: { name: '각성책:베지터', color: 'purple' },
    1455: { name: '초사이어인4 - 베지터[조각]', color: 'standard' },
    1456: { name: '풀파워 셀[조각]', color: 'standard' },
    1457: { name: '헬타임캡슐 우주선Lv2', color: 'cyan' },
    1458: { name: '베이비의 반지Lv2[유물]', color: 'gold' },
    1459: { name: '베이비의 보석Lv2[유물]', color: 'gold' },
    1460: { name: '베이비의 신발Lv2[유물]', color: 'gold' },
    1461: { name: '메탈쿠우라(약해진) 소환피리', color: 'cyan' },
    1462: { name: '브로리의 재능', color: 'standard' },
    1463: { name: '브로리의 최종힘[고유]', color: 'rainbow' },
    1465: { name: '베지트의 체력장갑[영웅]', color: 'cyan' },
    1466: { name: '베지트의 전투장갑[영웅]', color: 'cyan' },
    1467: { name: '베지트의 기력장갑[영웅]', color: 'cyan' },
    1468: { name: '베지트의 체력반지[영웅]', color: 'cyan' },
    1469: { name: '베지트의 전투반지[영웅]', color: 'cyan' },
    1470: { name: '베지트의 기력반지[영웅]', color: 'cyan' },
    1471: { name: '베지트의 만능반지[영웅]', color: 'cyan' },
    1472: { name: '베지트의 신발 [영웅]', color: 'rainbow' },
    1473: { name: '베지트의 도복 [영웅]', color: 'rainbow' },
    1474: { name: '베지트의 만능장갑 [영웅]', color: 'rainbow' },
    1475: { name: '진화의 보석', color: 'standard' },
    1476: { name: '단풍잎[Event]', color: 'standard' },
    1480: { name: '미스틱의 힘[스킬북]', color: 'cyan' },
    1482: { name: '손오반의 힘[고유]', color: 'rainbow' },
    1483: { name: '발전된 로봇 신체[스킬북]', color: 'cyan' },
    1484: { name: '영웅의 신전[칭호]', color: 'gold' },
    1485: { name: '영웅의 신전 조합서', color: 'rainbow' },
    1488: { name: '돌연변이 재배맨의 심장[영웅]', color: 'gold' },
    1489: { name: '초사이어인4 - 브로리[조각]', color: 'purple' },
    1490: { name: '각성책:브로리', color: 'purple' },
    1491: { name: '자연의 물약Lv2', color: 'standard' },
    1492: { name: '명예의 주화[Event]', color: 'standard' },
    1493: { name: '타레스의 반지 [전설]', color: 'red' },
    1494: { name: '타레스의 보물반지 [전설]', color: 'red' },
    1496: { name: '각성책:내퍼', color: 'purple' },
    1497: { name: '각성책:트랭크스(미래)', color: 'purple' },
    1502: { name: '각성책:도도리아', color: 'purple' },
    1503: { name: '각성책:자봉', color: 'purple' },
    1504: { name: '각성책:쿠우라', color: 'purple' },
    1508: { name: '각성책:인조인간 17호', color: 'purple' },
    1509: { name: '각성책:인조인간 18호', color: 'purple' },
    1510: { name: '각성책:인조인간 8호', color: 'purple' },
    1511: { name: '각성책 : 데브라', color: 'standard' },
    1512: { name: '각성책 : 바비디', color: 'standard' },
    1513: { name: '각성책:마인부우', color: 'purple' },
    1514: { name: '각성책 : 우부', color: 'standard' },
    1516: { name: '각성책:타피온', color: 'purple' },
    1523: { name: '각성책:파이크한', color: 'purple' },
    1524: { name: '각성책:베이비', color: 'purple' },
    1525: { name: '각성책:리루도', color: 'purple' },
    1528: { name: '숲의 물약', color: 'standard' },
    1529: { name: '신전 수호자의 투구[영웅]', color: 'gold' },
    1530: { name: '괴상한 물고기의 비늘', color: 'standard' },
    1532: { name: '인조인간 15호의 회로', color: 'standard' },
    1533: { name: '우부의 허리띠', color: 'standard' },
    1535: { name: '인조인간 13호의 모자', color: 'standard' },
    1536: { name: '우파의 깃털', color: 'standard' },
    1537: { name: '비델의 장갑', color: 'standard' },
    1538: { name: '미스터사탄의 챔피언 벨트', color: 'standard' },
    1539: { name: '오자루의 털', color: 'standard' },
    1540: { name: '다크 사우르스의 비늘갑옷', color: 'standard' },
    1541: { name: '초사이어인 라데츠의 각반', color: 'standard' },
    1542: { name: '타차원 오우거의 뿔', color: 'standard' },
    1543: { name: '초사이어인3 라데츠의 갈기', color: 'standard' },
    1544: { name: '거대 오자루의 꼬리', color: 'standard' },
    1545: { name: '런치의 리본', color: 'standard' },
    1547: { name: '타레스의 갑옷 조각', color: 'standard' },
    1548: { name: '거대 사우르스의 발톱', color: 'standard' },
    1550: { name: '슈퍼 쟈넨바[조각]', color: 'standard' },
    1551: { name: '순수악 마인부우[조각]', color: 'standard' },
    1552: { name: '헬타임캡슐 우주선Lv3', color: 'cyan' },
    1553: { name: '베이비의 반지Lv3[유물]', color: 'rainbow' },
    1554: { name: '베이비의 보석Lv3[유물]', color: 'rainbow' },
    1555: { name: '베이비의 신발Lv3[유물]', color: 'rainbow' },
    1556: { name: '골든 쿠우라[조각]', color: 'purple' },
    1557: { name: '골든 콜드대왕[조각]', color: 'standard' },
    1558: { name: '벌크업 무천도사[조각]', color: 'purple' },
    1559: { name: '각성 미스틱손오반[조각]', color: 'standard' },
    1563: { name: '골든 하이야 드래곤[조각]', color: 'standard' },
    1565: { name: '신룡의 비전서 · 거인의 힘', color: 'standard' },
    1567: { name: '신룡의 비전서 · 현자의 기', color: 'standard' },
    1571: { name: '신룡의 비전서 · 극살', color: 'standard' },
    1576: { name: '로얄 워터', color: 'standard' },
    1577: { name: '각성책:메탈 쿠우라', color: 'purple' },
    1578: { name: '각성책:킹 베지터', color: 'purple' },
    1579: { name: '각성책:로드 슬러그', color: 'purple' },
    1583: { name: '메탈 장갑', color: 'purple' },
    1584: { name: '메탈 코어', color: 'purple' },
    1586: { name: '바비디 마크', color: 'purple' },
    1587: { name: '데브라의 망토', color: 'purple' },
    1588: { name: '마인부우의 벨트', color: 'purple' },
    1592: { name: '투플 갑옷', color: 'purple' },
    1593: { name: '기생 칩', color: 'purple' },
    1594: { name: '베이비의 꼬리', color: 'standard' },
    1598: { name: '탐험일지-투플', color: 'standard' },
    1608: { name: '야무반[조각]', color: 'purple' },
    1609: { name: '각성책 : 블랙오공', color: 'standard' },
    1610: { name: '초사이어인 로제3 - 블랙 오공[조각]', color: 'purple' },
    1613: { name: '합체 자마스[조각]', color: 'standard' },
    1614: { name: '사이어인 왕자의 긍지[스킬북]', color: 'cyan' },
    1622: { name: '잠재력의 끝[스킬북]', color: 'cyan' },
    1624: { name: '21호의 캔디', color: 'cyan' },
    1625: { name: '황금 일족의 패왕[스킬북]', color: 'cyan' },
    1627: { name: '레이드 피규어 캡슐 - 프리저', color: 'cyan' },
    1633: { name: '헬레이드 피규어 캡슐 - 키드부우', color: 'cyan' },
    1639: { name: '폐허의 물약', color: 'standard' },
    1640: { name: '개발용 헬멧 +5[유물]', color: 'rainbow' },
    1642: { name: '오룡의 쪽지[Event]', color: 'cyan' },
    1647: { name: '저스티스 세이버[저스티스]', color: 'gold' },
    1648: { name: '아쿠아 블래스터[저스티스]', color: 'gold' },
    1649: { name: '썬더 클로[저스티스]', color: 'gold' },
    1650: { name: '리프 로드[저스티스]', color: 'gold' },
    1651: { name: '스틸 랜스[저스티스]', color: 'gold' },
    1652: { name: '하트 애로우[저스티스]', color: 'gold' },
    1653: { name: '섀도우 대거[저스티스]', color: 'gold' },
    1654: { name: '골든 저스티스 소드[저스티스]', color: 'gold' },
    1655: { name: '블라썸 바톤[저스티스]', color: 'gold' },
    1656: { name: '베놈 사이드[저스티스]', color: 'gold' },
    1657: { name: '스파크 부메랑[저스티스]', color: 'gold' },
    1658: { name: '버닝 건틀릿[저스티스]', color: 'gold' },
    1659: { name: '아이언 해머[저스티스]', color: 'gold' },
    1660: { name: '홀리 셉터[저스티스]', color: 'gold' },
    1661: { name: '어스 액스[저스티스]', color: 'gold' },
    1662: { name: '레인저 라이플[저스티스]', color: 'gold' },
    1663: { name: '딥 씨 트라이던트[저스티스]', color: 'gold' },
    493: { name: '피콜로의 망토', color: 'standard' },
    495: { name: '피콜로의 팔대', color: 'standard' },
    1001: { name: '각성책:어린 손오반', color: 'standard' },
    1464: { name: '브로리의 최종힘 조합서', color: 'standard' },
    1486: { name: '극한의 치매약', color: 'standard' },
    1498: { name: '각성책:손오천', color: 'standard' },
    1499: { name: '각성책:트랭크스(어린)', color: 'standard' },
    1500: { name: '각성책:버독', color: 'standard' },
    1501: { name: '각성책:타레스', color: 'standard' },
    1505: { name: '각성책:인조인간 13호', color: 'standard' },
    1506: { name: '각성책:인조인간 14호', color: 'standard' },
    1507: { name: '각성책:인조인간 15호', color: 'standard' },
    1517: { name: '각성책:블루장군', color: 'standard' },
    1518: { name: '각성책:박테리안', color: 'standard' },
    1519: { name: '각성책:우마왕', color: 'standard' },
    1520: { name: '각성책:팡', color: 'standard' },
    1521: { name: '각성책:하이야 드래곤', color: 'standard' },
    1522: { name: '각성책:천사 아리', color: 'standard' },
    1526: { name: '각성책:심벌', color: 'standard' },
    1527: { name: '각성책:유린', color: 'standard' },
    1641: { name: '슈퍼 베이비[조각]', color: 'standard' },
    1645: { name: '진 · 마인 21호[조각]', color: 'standard' },
    1665: { name: '각성책:케일', color: 'standard' },
    116: { name: '야무치의 스카프', color: 'standard' },
    122: { name: '야무진 서클렛', color: 'standard' },
    133: { name: '수련의 증표Lv5', color: 'standard' },
    137: { name: '수련의 증표Lv7', color: 'standard' },
    145: { name: '수련의 증표Lv11', color: 'standard' },
    237: { name: '수련의 증표Lv22', color: 'standard' },
    238: { name: '야무차 아뮬렛 조합서', color: 'standard' },
    263: { name: '크리링의 도복', color: 'standard' },
    264: { name: '크리링의 팔대', color: 'standard' },
    266: { name: '거북이 등딱지', color: 'standard' },
    273: { name: '오룡의 석궁', color: 'standard' },
    274: { name: '오룡의 제복', color: 'standard' },
    275: { name: '오룡의 팔대', color: 'standard' },
    277: { name: '로봇오룡의 도끼', color: 'standard' },
    278: { name: '로봇오룡의 갑옷', color: 'standard' },
    334: { name: '낡은 비밀대검', color: 'standard' },
    335: { name: '낡은 비밀갑옷', color: 'standard' },
    336: { name: '해골로봇 머리', color: 'standard' },
    393: { name: '역병 장갑', color: 'standard' },
    394: { name: '역병 팬티', color: 'standard' },
    395: { name: '역병 팔대', color: 'standard' },
    403: { name: '거북도사의 증표Lv5', color: 'standard' },
    415: { name: '거북도사의 증표Lv11', color: 'standard' },
    467: { name: '무천도사P의 반지', color: 'standard' },
    497: { name: '피콜로 도복', color: 'standard' },
    498: { name: '피콜로 반지', color: 'standard' },
    507: { name: '거북도사의 증표Lv26', color: 'standard' },
    515: { name: '거북도사의 증표Lv30', color: 'standard' },
    521: { name: '거북도사의 증표Lv33', color: 'standard' },
    555: { name: '맛있는 빵', color: 'standard' },
    564: { name: '내퍼의 자존심[칭호]', color: 'gold' },
    570: { name: '태양권[스킬북]', color: 'cyan' },
    571: { name: '신 낭아풍풍권[스킬북]', color: 'cyan' },
    578: { name: '건방진 복서[칭호]', color: 'gold' },
    585: { name: '스카우트[기본형] 조합서', color: 'standard' },
    628: { name: '지구의 강자[칭호]', color: 'gold' },
    640: { name: '굴드의 장갑', color: 'standard' },
    644: { name: '리쿰의 사이어인갑옷', color: 'standard' },
    646: { name: '버터 격퇴[칭호]', color: 'gold' },
    656: { name: '프리저 대장의 갑옷[세트]', color: 'standard' },
    680: { name: '나메크행성의 증표Lv11', color: 'standard' },
    693: { name: '지구 지킴이LV3 조합서', color: 'standard' },
    698: { name: '프리저의 분노 - 4단계[칭호]', color: 'gold' },
    709: { name: '오자루Lv2 킬러[칭호]', color: 'gold' },
    715: { name: '신 낭아풍풍권Lv2[스킬북]', color: 'cyan' },
    721: { name: '브루마의 스카우트 조합서', color: 'standard' },
    729: { name: '허세Lv2[스킬북]', color: 'cyan' },
    732: { name: '셀 주니어 피규어', color: 'standard' },
    733: { name: '계왕권 100배[스킬북]', color: 'cyan' },
    734: { name: '지구최강 신체Lv2[스킬북]', color: 'cyan' },
    737: { name: '거북도사의 수련Lv2[스킬북]', color: 'cyan' },
    738: { name: '피콜로의 수련Lv2[스킬북]', color: 'cyan' },
    742: { name: '인조인간 18호의 공포[칭호]', color: 'gold' },
    743: { name: '인조인간 19호의 나태[칭호]', color: 'gold' },
    753: { name: '셀 완성체 압도[칭호]', color: 'gold' },
    757: { name: '인조인간의 증표Lv2', color: 'standard' },
    771: { name: '인조인간의 증표Lv9', color: 'standard' },
    775: { name: '인조인간의 증표Lv11', color: 'standard' },
    779: { name: '셀의 장갑[세트]', color: 'standard' },
    780: { name: '셀의 바지[세트]', color: 'standard' },
    782: { name: '바비디 격퇴[칭호]', color: 'gold' },
    783: { name: '데브라의 바지', color: 'standard' },
    786: { name: '마인부우의 초콜렛', color: 'standard' },
    788: { name: '마인의 갑옷[세트]', color: 'standard' },
    790: { name: '마인의 바지[세트]', color: 'standard' },
    816: { name: '마인의 증표Lv7', color: 'standard' },
    820: { name: '마인의 증표Lv11', color: 'standard' },
    827: { name: '바비디 압도[칭호]', color: 'gold' },
    835: { name: '마인부우 친구[칭호]', color: 'gold' },
    837: { name: '기공탄 히트 - 확장[스킬북]', color: 'cyan' },
    839: { name: '지스의 기 수련[스킬북]', color: 'cyan' },
    852: { name: '강력한 허세[스킬북]', color: 'cyan' },
    877: { name: '마인의 증표Lv22', color: 'standard' },
    901: { name: '키드부우의 갑옷 조합서', color: 'standard' },
    909: { name: '에너지탄[스킬북]', color: 'cyan' },
    919: { name: '천진반의 도복', color: 'standard' },
    920: { name: '챠오즈의 팔찌', color: 'standard' },
    924: { name: '탐험일지-학선인', color: 'standard' },
    926: { name: '우주인 목걸이', color: 'standard' },
    927: { name: '로드 슬러그의 부츠', color: 'standard' },
    928: { name: '각성책:피콜로', color: 'standard' },
    931: { name: '생선', color: 'standard' },
    951: { name: '인조인간 18호 소환[스킬북]', color: 'cyan' },
    954: { name: '행복 상자[Event]', color: 'standard' },
    956: { name: '메탈쿠우라의 꼬리', color: 'standard' },
    961: { name: '셀의 혼', color: 'standard' },
    965: { name: '슈퍼부우의 혼', color: 'standard' },
    966: { name: '변신한 쿠우라의 혼', color: 'standard' },
    990: { name: '평화의 증표Lv11', color: 'standard' },
    994: { name: '그레이트 사이어맨의 정의[칭호]', color: 'gold' },
    995: { name: '학교 생활[칭호]', color: 'gold' },
    996: { name: '평화로운 추억', color: 'standard' },
    1016: { name: '인조인간 슈퍼 13호의 갑옷 조합서', color: 'standard' },
    1038: { name: '드래곤볼 탐지기Lv2 조합서', color: 'standard' },
    1070: { name: '발전의 증표Lv2', color: 'standard' },
    1074: { name: '발전의 증표Lv6', color: 'standard' },
    1079: { name: '발전의 증표Lv11', color: 'standard' },
    1083: { name: '인조인간 슈퍼 17호의 갑옷 조합서', color: 'standard' },
    1101: { name: '트랭크스의 검집', color: 'standard' },
    1102: { name: '트랭크스의 스카프', color: 'standard' },
    1107: { name: '쟈넨바의 갑옷 조합서', color: 'standard' },
    1108: { name: '쟈넨바의 장갑 조합서', color: 'standard' },
    1109: { name: '쟈넨바의 각반 조합서', color: 'standard' },
    1116: { name: '변신한 쟈넨바의 갑옷 조합서', color: 'standard' },
    1117: { name: '변신한 쟈넨바의 장갑 조합서', color: 'standard' },
    1118: { name: '변신한 쟈넨바의 각반 조합서', color: 'standard' },
    1195: { name: '추석 여운 선물 상자[Event]', color: 'standard' },
    1207: { name: '브로리의 힘Lv3 조합서', color: 'standard' },
    1209: { name: '뒤틀린 도도리아의 기운', color: 'standard' },
    1319: { name: '결의의 손오공의 가면', color: 'standard' },
    1333: { name: '방심의 라데츠의 무구', color: 'standard' },
    1337: { name: '공포에 질린 크리링의 도복', color: 'standard' },
    1339: { name: '공포에 질린 크리링의 마스크', color: 'standard' },
    1341: { name: '방심의 내퍼 팔찌', color: 'standard' },
    1343: { name: '방심의 내퍼 무구', color: 'standard' },
    1361: { name: '브로리의 힘Lv4 조합서', color: 'standard' },
    1405: { name: '진화의 증표Lv23', color: 'standard' },
    1412: { name: '진화의 증표Lv30', color: 'standard' },
    1413: { name: '진화의 증표Lv31', color: 'standard' },
    1417: { name: '진화의 증표Lv35', color: 'standard' },
    1418: { name: '진화의 증표Lv36', color: 'standard' },
    1420: { name: '진화의 증표Lv38', color: 'standard' },
    1421: { name: '진화의 증표Lv39', color: 'standard' },
    1422: { name: '진화의 증표Lv40', color: 'standard' },
    1424: { name: '진화의 증표Lv42', color: 'standard' },
    1426: { name: '진화의 증표Lv44', color: 'standard' },
    1451: { name: '용권 폭주[스킬북]', color: 'cyan' },
    1477: { name: '각성책:야콩', color: 'standard' },
    1479: { name: '골든 야콩 진화석', color: 'standard' },
    1495: { name: '퓨전책:오지터', color: 'standard' },
    1515: { name: '각성책:비델', color: 'standard' },
    1531: { name: '그레이트 사이어맨의 망토', color: 'standard' },
    1534: { name: '착한 마인부우의 사탕', color: 'standard' },
    1546: { name: '거대 오우거의 심장', color: 'standard' },
    1549: { name: '늑대 인간 왕의 송곳니', color: 'standard' },
    1564: { name: '황금 용의 비늘[스킬북]', color: 'cyan' },
    1566: { name: '신룡의 비전서 · 질풍의 몸놀림', color: 'cyan' },
    1568: { name: '신룡의 비전서 · 파괴의 일격', color: 'cyan' },
    1569: { name: '신룡의 비전서 · 금강불괴', color: 'cyan' },
    1573: { name: '신룡의 비전서 · 근성 수련', color: 'cyan' },
    1574: { name: '신룡의 비전서 · 탐구 수련', color: 'cyan' },
    1575: { name: '신룡의 비전서 · 행운 수련', color: 'cyan' },
    1585: { name: '빅게테스타의 칩', color: 'standard' },
    1606: { name: '퓨전책:야무반', color: 'standard' },
    1611: { name: '퓨전책:합체 자마스', color: 'standard' },
    1615: { name: '전설의 폭주[스킬북]', color: 'cyan' },
    1616: { name: '로제의 격분[스킬북]', color: 'cyan' },
    1617: { name: '차원의 지배자[스킬북]', color: 'cyan' },
    1618: { name: '순수악의 재생[스킬북]', color: 'cyan' },
    1619: { name: '황금 제왕의 위엄[스킬북]', color: 'cyan' },
    1620: { name: '황금 왕가의 갑주[스킬북]', color: 'cyan' },
    1623: { name: '신의 분노[스킬북]', color: 'cyan' },
    1626: { name: '완전체의 세포[스킬북]', color: 'cyan' },
    1632: { name: '레이드 피규어 캡슐 - 인조인간', color: 'standard' },
    1634: { name: '헬레이드 피규어 캡슐 - 메탈쿠우라', color: 'standard' },
    1637: { name: '헬레이드 피규어 캡슐 - 브로리', color: 'standard' },
    1638: { name: '인조인간 슈퍼 17호[조각]', color: 'standard' },
    1644: { name: '각성책:인조인간 21호', color: 'standard' },
    1646: { name: '그레이트 사이어우먼 비델[조각]', color: 'standard' },
    1664: { name: '레인보우 저스티스 블레이드[저스티스]', color: 'gold' },
    1666: { name: '케일[조각]', color: 'standard' }
};

// DOM Elements
const searchForm = document.getElementById('search-form');
const nicnameInput = document.getElementById('nicname-input');
const playerProfile = document.getElementById('player-profile');
const loadingSpinner = document.getElementById('loading-spinner');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

// Dashboard Columns
const columns = {
    basic: document.getElementById('col-basic'),
    detail: document.getElementById('col-detail'),
    equip: document.getElementById('col-equip'),
    bag: document.getElementById('col-bag'),
    attendance: document.getElementById('col-attendance'),
    hell: document.getElementById('col-hell'),
    db: document.getElementById('col-db'),
    potion: document.getElementById('col-potion'),
    other: document.getElementById('col-other'),
    link: document.getElementById('col-link'),
    rank: document.getElementById('col-rank')
};

// Dashboard Column Section wrappers for active tab display
const columnSections = {
    basic: document.getElementById('col-basic').closest('.grid-column'),
    detail: document.getElementById('col-detail').closest('.grid-column'),
    equip: document.getElementById('col-equip').closest('.grid-column'),
    bag: document.getElementById('col-bag').closest('.grid-column'),
    storage: document.getElementById('col-storage')?.closest('.grid-column'),
    attendance: document.getElementById('col-attendance')?.closest('.grid-column'),
    hell: document.getElementById('col-hell').closest('.grid-column'),
    db: document.getElementById('col-db').closest('.grid-column'),
    potion: document.getElementById('col-potion').closest('.grid-column'),
    other: document.getElementById('col-other').closest('.grid-column'),
    link: document.getElementById('col-link').closest('.grid-column'),
    rank: document.getElementById('col-rank').closest('.grid-column'),
    'frame-equip': document.getElementById('col-frame-equip')?.closest('.grid-column'),
    info: document.getElementById('col-info')?.closest('.grid-column')
};

// Switch active category tab
function switchTab(category) {
    // 1. Toggle active class on tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active');
            try {
                btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            } catch (e) {}
        } else {
            btn.classList.remove('active');
        }
    });

    // 2. Toggle active class on column sections
    for (let key in columnSections) {
        if (columnSections[key]) {
            const isRankTab = ['user-rank', 'contrib-rank', 'passion-rank', 'tower-rank'].includes(category);
            const isMatch = (key === category) || (key === 'rank' && isRankTab);
            if (isMatch) {
                columnSections[key].classList.add('active');
            } else {
                columnSections[key].classList.remove('active');
            }
        }
    }
}



// Utility: Get awakening level for a slot using SLOT_TO_UPBOOK reverse map
// PDATA1[upBookIdx - 1] = awakening level for that character
function getAwakeningLevel(pdata1Arr, slotNumInt) {
    if (!pdata1Arr || pdata1Arr.length === 0) return 0;
    const upBookIdx = SLOT_TO_UPBOOK[slotNumInt];
    if (upBookIdx === undefined) return 0;
    const arrIdx = upBookIdx - 1; // 0-based
    let val = (arrIdx >= 0 && arrIdx < pdata1Arr.length) ? (pdata1Arr[arrIdx] || 0) : 0;
    // 브로리(전설) 47번은 별도 각성책이 없어 브로리(약해진) 31번 수치 참조
    if (slotNumInt === 47 && val === 0 && pdata1Arr.length >= 31) {
        val = pdata1Arr[30] || 0;
    }
    return val;
}

function getFusionAwakening(pdata1Arr, slotNumInt) {
    const info = FUSION_AWAKENING_MAP[slotNumInt];
    if (!info || !pdata1Arr || pdata1Arr.length === 0) return null;
    const arrIdx = info.upBookIdx - 1;
    const level = (arrIdx >= 0 && arrIdx < pdata1Arr.length) ? (pdata1Arr[arrIdx] || 0) : 0;
    return { name: info.name, level };
}

// Utility: Format numbers with commas
function formatNumber(num) {
    if (num === undefined || num === null || isNaN(num)) return '0';
    return Number(num).toLocaleString('ko-KR');
}

// Utility: Format stat with max limit display
function formatStatWithMax(current, max) {
    const curVal = parseInt(current) || 0;
    const maxVal = parseInt(max) || 0;
    if (curVal >= maxVal) {
        return formatNumber(maxVal);
    }
    return `${formatNumber(curVal)} / ${formatNumber(maxVal)}`;
}

// Utility: Format percentages
function formatPercent(num) {
    if (num === undefined || num === null || isNaN(num)) return '0%';
    return num + '%';
}

// Utility: Decode Base64 or Plaintext to Comma-Separated Array
function decodeBase64ToArray(b64Str) {
    if (!b64Str) return [];
    const trimmed = String(b64Str).trim();
    if (trimmed.includes(',')) {
        return trimmed.split(',').map(s => s.trim());
    }
    try {
        const decodedStr = atob(trimmed);
        return decodedStr.split(',').map(s => s.trim());
    } catch (e) {
        return trimmed.split(',').map(s => s.trim());
    }
}

// Utility: Format Date string (MM/DD/YYYY HH:MM:SS -> Korean format)
function formatKoreanDate(dateStr) {
    if (!dateStr) return '저장 정보 없음';
    const match = dateStr.match(/^(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+):(\d+)$/);
    if (match) {
        const [_, month, day, year, hour, minute, second] = match;
        const hr = parseInt(hour);
        const ampm = hr >= 12 ? '오후' : '오전';
        const displayHour = hr > 12 ? hr - 12 : (hr === 0 ? 12 : hr);
        return `${year}년 ${month}월 ${day}일 ${ampm} ${String(displayHour).padStart(2, '0')}:${minute}:${second}`;
    }
    return dateStr;
}



// TT_TYPE1 Grade Mapping
const TT_GRADE_MAPPING = {
    0: '아이언',
    1: '브론즈',
    2: '실버',
    3: '골드',
    4: '다이아',
    5: '마스터',
    6: '그랜드',
    7: '챌린저',
    8: '조커',
    9: '로얄',
    10: 'G.O.D',
    11: 'SUPER G.O.D'
};

const GRADE_MULTIPLIERS = {
    0: { own: 70, friend: 50 },
    1: { own: 100, friend: 70 },
    2: { own: 130, friend: 90 },
    3: { own: 160, friend: 110 },
    4: { own: 190, friend: 130 },
    5: { own: 220, friend: 150 },
    6: { own: 250, friend: 170 },
    7: { own: 280, friend: 190 },
    8: { own: 310, friend: 210 },
    9: { own: 340, friend: 230 },
    10: { own: 370, friend: 250 },
    11: { own: 400, friend: 270 }
};

// 모험 진행도 단계 테이블 (테이블의 마지막 단계 maxVal이 기본 최종 모험진행도로 자동 인식됨)
const ADVENTURE_STAGES = [
    { maxVal: 66, name: "태초" },
    { maxVal: 300, name: "오자루" },
    { maxVal: 459, name: "나메물약" },
    { maxVal: 750, name: "셀주" },
    { maxVal: 1000, name: "마인물약" },
    { maxVal: 1501, name: "부우물약" },
    { maxVal: 1999, name: "평화물약" },
    { maxVal: 2500, name: "사이어맨" },
    { maxVal: 3000, name: "학습물약" },
    { maxVal: 3500, name: "우부" },
    { maxVal: 4000, name: "학물LV2" },
    { maxVal: 4500, name: "인조물약" },
    { maxVal: 5000, name: "13호" },
    { maxVal: 6000, name: "변화의물약" },
    { maxVal: 7000, name: "비델사탄" },
    { maxVal: 7500, name: "변화의물약2" },
    { maxVal: 8500, name: "어둠의물약" },
    { maxVal: 9000, name: "어둠의물약2" },
    { maxVal: 10000, name: "다크사우르스" },
    { maxVal: 11000, name: "슈퍼13호" },
    { maxVal: 12000, name: "초1라데츠" },
    { maxVal: 12999, name: "나무꾼의물약" },
    { maxVal: 13000, name: "스테이지7" },
    { maxVal: 14000, name: "초3라데츠" },
    { maxVal: 15000, name: "약탈꾼의물약" },
    { maxVal: 16000, name: "거대 오자루" },
    { maxVal: 17000, name: "그림자물약" },
    { maxVal: 18000, name: "자연의물약" },
    { maxVal: 19000, name: "타차원 오우거" },
    { maxVal: 20000, name: "자연의 물약Lv2" },
    { maxVal: 21000, name: "타레스" },
    { maxVal: 22000, name: "숲의 물약" },
    { maxVal: 23000, name: "늑대인간왕" },
    { maxVal: 24000, name: "모험가 길드 접수원-모험 의뢰" },
    { maxVal: 24100, name: "도도리아" },
    { maxVal: 24200, name: "자봉" },
    { maxVal: 24300, name: "자봉-변신" },
    { maxVal: 24400, name: "굴드" },
    { maxVal: 24500, name: "리쿰" },
    { maxVal: 24600, name: "버터" },
    { maxVal: 24700, name: "지스" },
    { maxVal: 24800, name: "캡틴 기뉴" },
    { maxVal: 24900, name: "프리저-3단계" },
    { maxVal: 25000, name: "프리저-완성체 풀파워" },
    { maxVal: 26000, name: "폐허의 잔당 소탕" },
    { maxVal: 27000, name: "폐허의 물약" },
    { maxVal: 28000, name: "차원 균열 봉쇄" },
    { maxVal: 29000, name: "심판자" },
    { maxVal: 30000, name: "Stage 9 셀 게임 경기장" }
];

// Utility: Get Adventure Stage name from progress value
function getAdventureStage(val) {
    const v = parseInt(val) || 0;
    for (let i = 0; i < ADVENTURE_STAGES.length; i++) {
        if (v <= ADVENTURE_STAGES[i].maxVal) return ADVENTURE_STAGES[i].name;
    }
    return "개발중";
}

// 버전별 마지막 모험진행도 동적 인식 (단계 테이블 최종값 + 서버/실데이터 최고치 자동 감지)
function getMaxAdventureCap(targetChar) {
    let cap = ADVENTURE_STAGES.length > 0 ? ADVENTURE_STAGES[ADVENTURE_STAGES.length - 1].maxVal : 30000;
    if (window.serverMaxAdventure && window.serverMaxAdventure > cap) {
        cap = window.serverMaxAdventure;
    }

    let observedMax = 0;
    let observedMaxCount = 0;
    const chars = Array.isArray(window.currentUserCharacters) ? window.currentUserCharacters : [];
    for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (!ch || ch.isCorrupted) continue;
        const v = parseInt(ch.adv !== undefined ? ch.adv : ch.adventure) || 0;
        if (v > 0 && v <= 200000) {
            if (v > observedMax) {
                observedMax = v;
                observedMaxCount = 1;
            } else if (v === observedMax) {
                observedMaxCount++;
            }
        }
    }
    if (targetChar && !targetChar.isCorrupted) {
        const tv = parseInt(targetChar.adv !== undefined ? targetChar.adv : targetChar.adventure) || 0;
        if (tv > observedMax && tv <= 200000) {
            observedMax = tv;
            observedMaxCount = 1;
        }
    }

    if (observedMax > cap) {
        if (observedMax % 100 === 0 || (observedMax - 1) % 100 === 0 || observedMaxCount >= 2) {
            cap = observedMax;
        } else {
            cap = Math.ceil(observedMax / 100) * 100;
        }
    }
    return cap;
}
window.getMaxAdventureCap = getMaxAdventureCap;

// 6대 마스터 조건 판정 및 뱃지 생성 함수
function getMasteryInfo(c) {
    if (!c) return { count: 0, isAllMaxed: false, badgeHtml: '', masteredList: [] };
    
    // 1. 레벨 (Level >= 6000)
    const lvlNum = parseInt(c.level) || 0;
    const isLvlMaxed = lvlNum >= 6000;
    
    // 2. 모험 (버전별 마지막 모험진행도 동적 인식)
    const advVal = c.adv !== undefined ? c.adv : c.adventure;
    const advNum = parseInt(advVal) || 0;
    const maxAdvCap = getMaxAdventureCap(c);
    const isAdvMaxed = advNum >= maxAdvCap;
    
    // 3. 투력 (CP >= 700000)
    const cpRaw = c.cp !== undefined && c.cp !== null ? c.cp : 0;
    const cpNum = typeof cpRaw === 'string' ? parseInt(cpRaw.replace(/,/g, '')) : parseInt(cpRaw);
    const isCpMaxed = (cpNum || 0) >= 700000;
    
    // 4. 영웅스텟 (힘, 민, 지 모두 >= maxOwnStat)
    const maxOwnRaw = c.maxOwnStat !== undefined && c.maxOwnStat !== null ? c.maxOwnStat : 0;
    const maxOwnVal = typeof maxOwnRaw === 'string' ? parseInt(maxOwnRaw.replace(/,/g, '')) : parseInt(maxOwnRaw);
    const strRaw = c.str !== undefined && c.str !== null ? c.str : 0;
    const strVal = typeof strRaw === 'string' ? parseInt(strRaw.replace(/,/g, '')) : parseInt(strRaw);
    const agiRaw = c.agi !== undefined && c.agi !== null ? c.agi : 0;
    const agiVal = typeof agiRaw === 'string' ? parseInt(agiRaw.replace(/,/g, '')) : parseInt(agiRaw);
    const intRaw = c.intVal !== undefined && c.intVal !== null ? c.intVal : 0;
    const intVal = typeof intRaw === 'string' ? parseInt(intRaw.replace(/,/g, '')) : parseInt(intRaw);
    
    const isOwnStrMaxed = Boolean(maxOwnVal > 0 && strVal >= maxOwnVal);
    const isOwnAgiMaxed = Boolean(maxOwnVal > 0 && agiVal >= maxOwnVal);
    const isOwnIntMaxed = Boolean(maxOwnVal > 0 && intVal >= maxOwnVal);
    const isOwnStatMaxed = Boolean(isOwnStrMaxed && isOwnAgiMaxed && isOwnIntMaxed);
    
    // 5. 극한 (Limit >= 10)
    const limitNum = (c.limit !== undefined && c.limit !== null) ? parseInt(c.limit) : -1;
    const isLimitMaxed = (limitNum >= 10);
    
    // 6. 성급 (닼레8 or 다크레드8)
    const starGradeClean = c.starGrade ? c.starGrade.toString().replace(/\s+/g, '') : '';
    const isStarMaxed = Boolean(starGradeClean === '닼레8' || starGradeClean === '다크레드8');

    const masteredList = [];
    if (isLvlMaxed) masteredList.push('레벨');
    if (isAdvMaxed) masteredList.push('모험');
    if (isCpMaxed) masteredList.push('투력');
    if (isOwnStatMaxed) masteredList.push('영웅스텟');
    if (isLimitMaxed) masteredList.push('극한');
    if (isStarMaxed) masteredList.push('성급');

    const count = masteredList.length;
    const isAllMaxed = (count === 6);

    let badgeHtml = '';
    if (count === 6) {
        badgeHtml = `<span class="badge badge-all-max char-all-max-badge" title="6대 마스터 완료 (올맥스!): ${masteredList.join(', ')}">올맥스</span>`;
    } else if (count >= 1 && count <= 5) {
        badgeHtml = `<span class="badge badge-stars char-stars-badge stars-${count}" title="마스터 달성 (${count}/6): ${masteredList.join(', ')}">${'★'.repeat(count)}</span>`;
    }

    return {
        isLvlMaxed,
        isAdvMaxed,
        isCpMaxed,
        isOwnStrMaxed,
        isOwnAgiMaxed,
        isOwnIntMaxed,
        isOwnStatMaxed,
        isLimitMaxed,
        isStarMaxed,
        masteredList,
        count,
        isAllMaxed,
        badgeHtml
    };
}

function _sortMapVersions(versionsMap) {
    return Object.keys(versionsMap || {})
        .filter(v => versionsMap[v] && versionsMap[v].is_all_chars && (versionsMap[v].count || 0) > 0)
        .sort((a, b) => (parseInt(a.replace(/\D/g, ''), 10) || 0) - (parseInt(b.replace(/\D/g, ''), 10) || 0));
}

function buildAllMaxBadgesHtml(versionsMap, latestVer) {
    const achievedVers = _sortMapVersions(versionsMap);
    if (achievedVers.length === 0) return '';

    const latestUpper = (latestVer || 'V21').toUpperCase();
    const hasLatest = achievedVers.includes(latestUpper);
    const verSummary = achievedVers.map(v => {
        const info = versionsMap[v];
        return `${v} (전캐릭 ${info.count}/${info.total || info.count})`;
    }).join(', ');

    let html = '';
    // 신버전 기준 메인 올마스터 배지 (전캐릭 올맥스 달성 시에만 표시, 신버전 미달성 시 비표시)
    if (hasLatest) {
        const latestInfo = versionsMap[latestUpper];
        const scopeText = `전캐릭 ${latestInfo.count}/${latestInfo.total || latestInfo.count}캐릭`;
        html += `<span class="id-allmax-badge" title="현재 신버전(${latestUpper}) 전캐릭 올맥스 달성 (${scopeText})&#10;전체 달성 버전: ${verSummary}">★ 올마스터 ★</span>`;
    }

    // 맵 버전별 전캐릭 달성 배지 (마우스 올리면 달성 버전 상세 표시)
    achievedVers.forEach(v => {
        const info = versionsMap[v];
        const isLatest = (v === latestUpper);
        const scopeText = `전캐릭(${info.count}/${info.total || info.count})`;
        const dateNote = info.updated_at ? ` · ${info.updated_at}` : '';
        const statusNote = isLatest ? '현재 신버전' : `이전 버전 (신버전 ${latestUpper} 기준 갱신됨)`;
        html += `<span class="id-allmax-ver-pill ${isLatest ? 'is-latest' : 'is-past'}" title="${v} 맵 버전 전캐릭 올맥스 달성 (${scopeText}${dateNote})&#10;상태: ${statusNote}">${v} 올마스터</span>`;
    });

    return html;
}

function syncUserAllMaxHistory(nicName, userVer, latestVer, characters, serverVersions) {
    const allMaxChars = (characters || []).filter(c => getMasteryInfo(c).isAllMaxed);
    const isAllCharsMax = characters.length > 0 && allMaxChars.length >= characters.length;
    const mergedVersions = Object.assign({}, serverVersions || {});
    const targetVer = (userVer || latestVer || 'V21').toUpperCase();

    if (isAllCharsMax) {
        mergedVersions[targetVer] = {
            count: allMaxChars.length,
            total: characters.length,
            is_all_chars: true,
            chars: allMaxChars.map(c => c.name).slice(0, 15)
        };
    } else {
        delete mergedVersions[targetVer];
    }

    // 서버에 기록 동기화 (비동기)
    fetch('/api/allmax-record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nicName,
            version: targetVer,
            allMaxCount: isAllCharsMax ? allMaxChars.length : 0,
            totalChars: characters.length,
            chars: isAllCharsMax ? allMaxChars.map(c => c.name) : []
        })
    }).then(r => r.json()).then(res => {
        if (res && res.success) {
            window.allMaxUsersCache = window.allMaxUsersCache || {};
            if (Object.keys(res.versions || {}).length > 0) {
                window.allMaxUsersCache[nicName.trim().toLowerCase()] = { nicName, versions: res.versions };
            } else {
                delete window.allMaxUsersCache[nicName.trim().toLowerCase()];
            }
        }
    }).catch(() => {});

    return mergedVersions;
}

function buildPointHistoryInfo(pointHistory, fieldKey, label, currentVal, currentVer) {
    const versionsObj = (pointHistory && pointHistory.versions) ? pointHistory.versions : {};
    const changesArr = (pointHistory && Array.isArray(pointHistory.changes)) ? pointHistory.changes : [];
    const curNum = parseInt(currentVal) || 0;
    const curVerUpper = (currentVer || 'V21').toUpperCase();

    const verKeys = Object.keys(versionsObj)
        .sort((a, b) => (parseInt(a.replace(/\D/g, ''), 10) || 0) - (parseInt(b.replace(/\D/g, ''), 10) || 0));
    if (!verKeys.includes(curVerUpper)) verKeys.push(curVerUpper);

    let prevVerVal = null;
    const verRows = verKeys.map(v => {
        const entry = versionsObj[v];
        const val = (v === curVerUpper && entry === undefined) ? curNum : (parseInt(entry && entry[fieldKey]) || 0);
        const delta = prevVerVal !== null ? (val - prevVerVal) : null;
        prevVerVal = val;
        return { version: v, val, delta, updated_at: entry ? entry.updated_at : '' };
    });

    // 최근 값 변동 이력 (해당 필드 값이 이전 기록과 달라진 시점만 추출)
    const fieldChanges = [];
    let prevChVal = null;
    changesArr.forEach(ch => {
        const v = parseInt(ch[fieldKey]) || 0;
        if (prevChVal === null || v !== prevChVal) {
            fieldChanges.push({
                version: ch.version || curVerUpper,
                date: ch.date || '',
                val: v,
                delta: prevChVal !== null ? (v - prevChVal) : null
            });
            prevChVal = v;
        }
    });
    const recentChanges = fieldChanges.slice(-5).reverse();

    const titleLines = [`[${label}] 현재: ${formatNumber(curNum)}`];
    if (verRows.length > 0) {
        titleLines.push('— 버전별 누적 —');
        verRows.forEach(r => {
            const dStr = r.delta !== null && r.delta !== 0 ? ` (${r.delta > 0 ? '+' : ''}${formatNumber(r.delta)})` : '';
            titleLines.push(`${r.version}: ${formatNumber(r.val)}${dStr}`);
        });
    }
    if (recentChanges.length > 1) {
        titleLines.push('— 최근 변동 —');
        recentChanges.forEach(c => {
            const dStr = c.delta !== null && c.delta !== 0 ? ` (${c.delta > 0 ? '+' : ''}${formatNumber(c.delta)})` : '';
            titleLines.push(`${c.version} (${c.date}): ${formatNumber(c.val)}${dStr}`);
        });
    }

    const verRowsHtml = verRows.map(r => {
        const dHtml = (r.delta !== null && r.delta !== 0)
            ? `<span class="${r.delta > 0 ? 'ph-delta-pos' : 'ph-delta-neg'}">${r.delta > 0 ? '+' : ''}${formatNumber(r.delta)}</span>`
            : '';
        return `<div class="ph-row"><span class="ph-ver">${r.version}</span><span class="ph-val">${formatNumber(r.val)}${dHtml}</span></div>`;
    }).join('');

    const changesHtml = recentChanges.length > 1
        ? `<div class="ph-section-label">최근 변동 내역</div>` + recentChanges.map(c => {
            const dHtml = (c.delta !== null && c.delta !== 0)
                ? `<span class="${c.delta > 0 ? 'ph-delta-pos' : 'ph-delta-neg'}">${c.delta > 0 ? '+' : ''}${formatNumber(c.delta)}</span>`
                : '';
            return `<div class="ph-row"><span style="color:var(--text-muted);">${c.version} ${c.date}</span><span class="ph-val">${formatNumber(c.val)}${dHtml}</span></div>`;
        }).join('')
        : '';

    const popoverHtml = `
        <div class="ph-title">${label} 누적 / 변동 내역</div>
        <div class="ph-section-label">버전별 기록</div>
        ${verRowsHtml}
        ${changesHtml}
    `;

    return { titleText: titleLines.join('\n'), popoverHtml };
}

function _getGlobalPointHistoryPopover() {
    let pop = document.getElementById('global-point-history-popover');
    if (!pop) {
        pop = document.createElement('div');
        pop.id = 'global-point-history-popover';
        pop.className = 'point-history-popover';
        document.body.appendChild(pop);
    }
    return pop;
}

function applyPointHistoryTooltips(pointHistory, data, currentVer) {
    const targets = [
        { elId: 'stat-special-point', key: 'SPECIAL_POINT', label: '기여점수', val: data.SPECIAL_POINT || 0 },
        { elId: 'stat-angel-point', key: 'AP', label: '엔젤포인트', val: data.AP || 0 },
        { elId: 'stat-season-point', key: 'SP', label: '시즌포인트', val: data.SP || 0 },
        { elId: 'stat-rank-point', key: 'RANK_POINT', label: '랭킹 포인트', val: data.RANK_POINT || 0 }
    ];

    targets.forEach(t => {
        const valEl = document.getElementById(t.elId);
        if (!valEl) return;
        const card = valEl.closest('.stat-card');
        if (!card) return;

        const info = buildPointHistoryInfo(pointHistory, t.key, t.label, t.val, currentVer);
        card.classList.add('has-point-history');
        card.removeAttribute('title');
        card._pointHistoryHtml = info.popoverHtml;

        if (!card._pointHistoryBound) {
            card._pointHistoryBound = true;
            card.addEventListener('mouseenter', () => {
                const pop = _getGlobalPointHistoryPopover();
                pop.innerHTML = card._pointHistoryHtml || '';
                pop.classList.add('visible');
                const rect = card.getBoundingClientRect();
                const popRect = pop.getBoundingClientRect();
                let left = rect.left;
                if (left + popRect.width > window.innerWidth - 10) {
                    left = Math.max(10, window.innerWidth - popRect.width - 10);
                }
                let top = rect.bottom + 6;
                if (top + popRect.height > window.innerHeight - 10) {
                    top = Math.max(10, rect.top - popRect.height - 6);
                }
                pop.style.left = `${left}px`;
                pop.style.top = `${top}px`;
            });
            card.addEventListener('mouseleave', () => {
                const pop = document.getElementById('global-point-history-popover');
                if (pop) pop.classList.remove('visible');
            });
        }
    });
}

function getBorderTagHtml(mastery) {
    if (!mastery || mastery.count < 1) return '';
    const starText = mastery.isAllMaxed ? '★올맥스★' : '★'.repeat(mastery.count);
    const tagClass = mastery.isAllMaxed ? 'char-border-tag char-border-tag-all-max' : `char-border-tag char-border-tag-${mastery.count}`;
    
    const completedStr = mastery.masteredList.length > 0 ? mastery.masteredList.join(', ') : '없음';
    const allCriteria = ['레벨', '모험', '투력', '영웅스텟', '극한', '성급'];
    const uncompletedList = allCriteria.filter(item => !mastery.masteredList.includes(item));
    const uncompletedStr = uncompletedList.length > 0 ? uncompletedList.join(', ') : '없음';

    const titleAttr = mastery.isAllMaxed
        ? `★ 6대 마스터 완전 달성 (올맥스) ★&#10;완료: ${completedStr}`
        : `★ 마스터 진행도 (${mastery.count}/6) ★&#10;완료: ${completedStr}&#10;미완료: ${uncompletedStr}`;

    const titleText = mastery.isAllMaxed ? '★ 6대 마스터 완료 (올맥스) ★' : `★ 마스터 진행도 (${mastery.count}/6) ★`;
    const waitRow = !mastery.isAllMaxed
        ? `<div class="tag-tooltip-row"><span class="tag-tt-label wait">⏳ 미완료:</span> <span class="tag-tt-val">${uncompletedStr}</span></div>`
        : '';

    return `<div class="${tagClass}" title="${titleAttr}">
        <span class="tag-stars-text">${starText}</span>
        <div class="tag-tooltip-bubble">
            <div class="tag-tooltip-title">${titleText}</div>
            <div class="tag-tooltip-row"><span class="tag-tt-label done">✔ 완료:</span> <span class="tag-tt-val">${completedStr}</span></div>
            ${waitRow}
        </div>
    </div>`;
}

function createBorderTagElement(mastery) {
    if (!mastery || mastery.count < 1) return null;
    const tag = document.createElement('div');
    tag.className = mastery.isAllMaxed ? 'char-border-tag char-border-tag-all-max' : `char-border-tag char-border-tag-${mastery.count}`;
    
    const starText = mastery.isAllMaxed ? '★올맥스★' : '★'.repeat(mastery.count);
    const completedStr = mastery.masteredList.length > 0 ? mastery.masteredList.join(', ') : '없음';
    const allCriteria = ['레벨', '모험', '투력', '영웅스텟', '극한', '성급'];
    const uncompletedList = allCriteria.filter(item => !mastery.masteredList.includes(item));
    const uncompletedStr = uncompletedList.length > 0 ? uncompletedList.join(', ') : '없음';

    tag.title = mastery.isAllMaxed
        ? `★ 6대 마스터 완전 달성 (올맥스) ★
완료: ${completedStr}`
        : `★ 마스터 진행도 (${mastery.count}/6) ★
완료: ${completedStr}
미완료: ${uncompletedStr}`;

    const titleText = mastery.isAllMaxed ? '★ 6대 마스터 완료 (올맥스) ★' : `★ 마스터 진행도 (${mastery.count}/6) ★`;
    const waitRow = !mastery.isAllMaxed
        ? `<div class="tag-tooltip-row"><span class="tag-tt-label wait">⏳ 미완료:</span> <span class="tag-tt-val">${uncompletedStr}</span></div>`
        : '';

    tag.innerHTML = `
        <span class="tag-stars-text">${starText}</span>
        <div class="tag-tooltip-bubble">
            <div class="tag-tooltip-title">${titleText}</div>
            <div class="tag-tooltip-row"><span class="tag-tt-label done">✔ 완료:</span> <span class="tag-tt-val">${completedStr}</span></div>
            ${waitRow}
        </div>
    `;
    return tag;
}

// Render Equipment Card (for 장비현황 tab)
function createEquipmentCard(char) {
    const card = document.createElement('div');
    card.className = 'equip-card';
    const spTheme = (typeof getSpecialCardTheme === 'function' && typeof char !== 'undefined' && char) ? getSpecialCardTheme(char.nicName || window.currentSearchNicName, char.name, char.slotNum) : null;
    if (spTheme) card.classList.add(spTheme.className);

    // Name Row
    const nameRow = document.createElement('div');
    nameRow.className = 'char-name-row';
    if (typeof char !== 'undefined' && char && char.name && typeof createHeroIconElement === 'function') {
        const iconImg = createHeroIconElement(char.name, char.slotNum, 52);
        if (iconImg) {
            const iconWrapper = document.createElement('span');
            iconWrapper.className = 'char-avatar-clickable';
            iconWrapper.title = '클릭 시 기본현황 팝업 (기본/장비 전환 가능)';
            iconWrapper.onclick = (e) => {
                e.stopPropagation();
                openPersonalCharPopup(char.slotNum, 'basic');
            };
            iconWrapper.appendChild(iconImg);
            nameRow.appendChild(iconWrapper);
        }
    }
    const nameSpan = document.createElement('span');
    // Name color: green if attended today
    nameSpan.className = char.isTodaySave ? 'char-name char-name--attended' : 'char-name';
    nameSpan.textContent = char.name;
    if (typeof char !== 'undefined' && char && typeof getSpecialCardTheme === 'function') {
        const theme = getSpecialCardTheme(char.nicName || window.currentSearchNicName, char.name, char.slotNum);
        if (theme) {
            setTimeout(() => {
                if (!nameRow.querySelector('.' + theme.badgeClass)) {
                    const hBadge = document.createElement('span');
                    hBadge.className = theme.badgeClass;
                    hBadge.textContent = theme.badgeText;
                    nameRow.appendChild(hBadge);
                }
            }, 0);
        }
    }
    nameRow.appendChild(nameSpan);
    const mastery = getMasteryInfo(char);
    if (mastery.isAllMaxed) card.classList.add('char-card-all-maxed');
    else if (mastery.count >= 1) card.classList.add('char-card-mastery-' + mastery.count);
    const borderTag = createBorderTagElement(mastery);
    if (borderTag) card.appendChild(borderTag);

    if (char.isCorrupted) {
        const errorBadge = document.createElement('span');
        errorBadge.className = 'char-error-badge';
        errorBadge.textContent = '오류';
        nameRow.appendChild(errorBadge);
    }
    if (char.isLatestSave) {
        const latestBadge = document.createElement('span');
        latestBadge.className = 'char-latest-badge char-latest-top';
        latestBadge.textContent = '제일마지막저장';
        nameRow.appendChild(latestBadge);
    }
    if (char.isTodaySave) {
        const attendBadge = document.createElement('span');
        attendBadge.className = 'char-attend-badge';
        attendBadge.textContent = '출첵완';
        nameRow.appendChild(attendBadge);
    } else if (char.missedDays > 0) {
        const missedBadge = document.createElement('span');
        const maxDays = 14 + (char.ttType !== undefined ? char.ttType : 2);
        const ratio = char.missedDays / maxDays;
        const severity = ratio >= 0.7 ? 'high' : ratio >= 0.4 ? 'mid' : 'low';
        missedBadge.className = `char-missed-badge char-missed-${severity}`;
        missedBadge.textContent = `${char.missedDays}d`;
        missedBadge.title = `미접속 ${char.missedDays}일 (상한 ${maxDays}일)`;
        nameRow.appendChild(missedBadge);
    }
    card.appendChild(nameRow);

    // Equip List container
    const equipList = document.createElement('div');
    equipList.className = 'equip-list';

    // Helper to render individual item with color styling
    function renderItem(itemId) {
        const item = ITEM_MAPPING[itemId] || { name: `아이템 ${itemId}`, color: 'standard' };
        const itemDiv = document.createElement('div');
        itemDiv.className = `equip-item item-${item.color} equip-item-clickable`;
        itemDiv.textContent = item.name;
        itemDiv.setAttribute('onclick', `showItemModal(${itemId})`);
        return itemDiv;
    }

    // 1. Render My items
    if (char.myItems && char.myItems.length > 0) {
        char.myItems.forEach(itemId => {
            equipList.appendChild(renderItem(itemId));
        });
    }

    // 2. Render Friend Divider (always show separator matching screenshot)
    const divider = document.createElement('div');
    divider.className = 'equip-divider';
    divider.textContent = '친구';
    equipList.appendChild(divider);

    // 3. Render Friend items
    if (char.friendItems && char.friendItems.length > 0) {
        char.friendItems.forEach(itemId => {
            equipList.appendChild(renderItem(itemId));
        });
    }

    card.appendChild(equipList);
    return card;
}

// Render Backpack Card (for 배낭현황 tab)
function createBackpackCard(char) {
    const card = document.createElement('div');
    card.className = 'equip-card bag-card';
    const spTheme = (typeof getSpecialCardTheme === 'function' && typeof char !== 'undefined' && char) ? getSpecialCardTheme(char.nicName || window.currentSearchNicName, char.name, char.slotNum) : null;
    if (spTheme) card.classList.add(spTheme.className);

    // Name Row
    const nameRow = document.createElement('div');
    nameRow.className = 'char-name-row';
    if (typeof char !== 'undefined' && char && char.name && typeof createHeroIconElement === 'function') {
        const iconImg = createHeroIconElement(char.name, char.slotNum, 52);
        if (iconImg) {
            const iconWrapper = document.createElement('span');
            iconWrapper.className = 'char-avatar-clickable';
            iconWrapper.title = '클릭 시 기본현황 팝업 (기본/장비 전환 가능)';
            iconWrapper.onclick = (e) => {
                e.stopPropagation();
                openPersonalCharPopup(char.slotNum, 'basic');
            };
            iconWrapper.appendChild(iconImg);
            nameRow.appendChild(iconWrapper);
        }
    }
    const nameSpan = document.createElement('span');
    nameSpan.className = char.isTodaySave ? 'char-name char-name--attended' : 'char-name';
    nameSpan.textContent = char.name;
    if (typeof char !== 'undefined' && char && typeof getSpecialCardTheme === 'function') {
        const theme = getSpecialCardTheme(char.nicName || window.currentSearchNicName, char.name, char.slotNum);
        if (theme) {
            setTimeout(() => {
                if (!nameRow.querySelector('.' + theme.badgeClass)) {
                    const hBadge = document.createElement('span');
                    hBadge.className = theme.badgeClass;
                    hBadge.textContent = theme.badgeText;
                    nameRow.appendChild(hBadge);
                }
            }, 0);
        }
    }
    nameRow.appendChild(nameSpan);
    const mastery = getMasteryInfo(char);
    if (mastery.isAllMaxed) card.classList.add('char-card-all-maxed');
    else if (mastery.count >= 1) card.classList.add('char-card-mastery-' + mastery.count);
    const borderTag = createBorderTagElement(mastery);
    if (borderTag) card.appendChild(borderTag);

    if (char.isCorrupted) {
        const errorBadge = document.createElement('span');
        errorBadge.className = 'char-error-badge';
        errorBadge.textContent = '오류';
        nameRow.appendChild(errorBadge);
    }
    if (char.isLatestSave) {
        const latestBadge = document.createElement('span');
        latestBadge.className = 'char-latest-badge char-latest-top';
        latestBadge.textContent = '제일마지막저장';
        nameRow.appendChild(latestBadge);
    }
    if (char.isTodaySave) {
        const attendBadge = document.createElement('span');
        attendBadge.className = 'char-attend-badge';
        attendBadge.textContent = '출첵완';
        nameRow.appendChild(attendBadge);
    } else if (char.missedDays > 0) {
        const missedBadge = document.createElement('span');
        const maxDays = 14 + (char.ttType !== undefined ? char.ttType : 2);
        const ratio = char.missedDays / maxDays;
        const severity = ratio >= 0.7 ? 'high' : ratio >= 0.4 ? 'mid' : 'low';
        missedBadge.className = `char-missed-badge char-missed-${severity}`;
        missedBadge.textContent = `${char.missedDays}d`;
        missedBadge.title = `미접속 ${char.missedDays}일 (상한 ${maxDays}일)`;
        nameRow.appendChild(missedBadge);
    }
    card.appendChild(nameRow);

    // Section Renderer helper
    function renderSection(title, items, icon) {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'bag-section';
        sectionDiv.style.marginTop = '12px';

        const titleEl = document.createElement('div');
        titleEl.className = 'bag-section-title';
        titleEl.style.fontSize = '0.82rem';
        titleEl.style.fontWeight = 'bold';
        titleEl.style.color = 'var(--cyan)';
        titleEl.style.marginBottom = '6px';
        titleEl.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
        titleEl.style.paddingBottom = '3px';
        titleEl.innerHTML = `${icon} ${title}`;
        sectionDiv.appendChild(titleEl);

        const listDiv = document.createElement('div');
        listDiv.style.display = 'flex';
        listDiv.style.flexDirection = 'column';
        listDiv.style.gap = '4px';

        if (items && items.length > 0) {
            items.forEach(itemInfo => {
                const item = ITEM_MAPPING[itemInfo.id] || { name: `아이템 ${itemInfo.id}`, color: 'standard' };
                const itemRow = document.createElement('div');
                itemRow.className = 'bag-item-row';
                itemRow.dataset.itemName = (item.name || '').toLowerCase();
                itemRow.dataset.itemId = itemInfo.id;
                itemRow.style.display = 'flex';
                itemRow.style.justifyContent = 'space-between';
                itemRow.style.alignItems = 'center';
                itemRow.style.padding = '4px 8px';
                itemRow.style.borderRadius = '4px';
                itemRow.style.background = 'rgba(255, 255, 255, 0.02)';
                itemRow.style.border = '1px solid rgba(255, 255, 255, 0.05)';

                const nameEl = document.createElement('span');
                nameEl.className = `equip-item item-${item.color} equip-item-clickable`;
                nameEl.textContent = item.name;
                nameEl.style.fontSize = '0.8rem';
                nameEl.setAttribute('onclick', `showItemModal(${itemInfo.id})`);

                const countEl = document.createElement('span');
                countEl.style.fontSize = '0.78rem';
                countEl.style.fontWeight = '750';
                countEl.style.color = itemInfo.count > 0 ? 'var(--gold)' : 'var(--text-muted)';
                countEl.textContent = itemInfo.count > 0 ? `${itemInfo.count}개` : '소지';

                itemRow.appendChild(nameEl);
                itemRow.appendChild(countEl);
                listDiv.appendChild(itemRow);
            });
        } else {
            const emptyEl = document.createElement('div');
            emptyEl.style.fontSize = '0.75rem';
            emptyEl.style.color = 'var(--text-muted)';
            emptyEl.style.fontStyle = 'italic';
            emptyEl.style.paddingLeft = '6px';
            emptyEl.textContent = '비어있음';
            listDiv.appendChild(emptyEl);
        }

        sectionDiv.appendChild(listDiv);
        return sectionDiv;
    }

    const bagContainer = document.createElement('div');
    bagContainer.className = 'bag-sections-container';
    bagContainer.style.cssText = 'display: flex; flex-direction: column; gap: 10px; width: 100%;';
    
    // 기본 배낭 아이템
    bagContainer.appendChild(renderSection('배낭 아이템', char.backpackItems, '🎒'));

    // 창고배낭1~4 중 아이템이 있는 가방만
    const activeWarehouseBags = (char.warehouseBags || []).map((bagItems, idx) => ({
        idx: idx + 1,
        items: bagItems
    })).filter(b => b.items.length > 0);

    if (activeWarehouseBags.length > 0) {
        const whHeader = document.createElement('div');
        whHeader.className = 'bag-group-header';
        whHeader.style.cssText = 'font-size:0.8rem;font-weight:bold;color:var(--gold);margin-top:10px;margin-bottom:4px;border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;';
        whHeader.textContent = '📦 창고배낭';
        bagContainer.appendChild(whHeader);

        const gridDiv = document.createElement('div');
        gridDiv.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; width: 100%;';
        
        activeWarehouseBags.forEach(bag => {
            gridDiv.appendChild(renderSection(`창고배낭${bag.idx}`, bag.items, '📦'));
        });
        bagContainer.appendChild(gridDiv);
    }

    // 후원창고배낭1~4 중 아이템이 있는 가방만
    const activeSponsorBags = (char.sponsorWarehouseBags || []).map((bagItems, idx) => ({
        idx: idx + 1,
        items: bagItems
    })).filter(b => b.items.length > 0);

    if (activeSponsorBags.length > 0) {
        const spHeader = document.createElement('div');
        spHeader.className = 'bag-group-header';
        spHeader.style.cssText = 'font-size:0.8rem;font-weight:bold;color:var(--cyan);margin-top:10px;margin-bottom:4px;border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;';
        spHeader.textContent = '🎁 후원창고배낭';
        bagContainer.appendChild(spHeader);

        const gridDiv = document.createElement('div');
        gridDiv.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; width: 100%;';

        activeSponsorBags.forEach(bag => {
            gridDiv.appendChild(renderSection(`후원창고배낭${bag.idx}`, bag.items, '🎁'));
        });
        bagContainer.appendChild(gridDiv);
    }

    card.appendChild(bagContainer);

    return card;
}

// Render Account Figures Card
function createFiguresCard(data) {
    const card = document.createElement('div');
    card.className = 'char-card figures-card';

    const nameRow = document.createElement('div');
    nameRow.className = 'char-name-row';
    if (typeof char !== 'undefined' && char && char.name && typeof createHeroIconElement === 'function') {
        const iconImg = createHeroIconElement(char.name, char.slotNum, 26);
        if (iconImg) nameRow.appendChild(iconImg);
    }
    const nameSpan = document.createElement('span');
    nameSpan.className = 'char-name';
    nameSpan.textContent = '🏆 계정 피규어 현황';
    nameRow.appendChild(nameSpan);
    card.appendChild(nameRow);

    const statsBlock = document.createElement('div');
    statsBlock.className = 'char-stats-block';

    const figGrid = document.createElement('div');
    figGrid.className = 'figures-grid';

    let totalFigures = 0;
    for (let i = 1; i <= 10; i++) {
        const val = parseInt(data[`SPON_POKET${i}`]) || 0;
        totalFigures += val;

        const figItem = document.createElement('div');
        figItem.className = 'fig-item';
        figItem.innerHTML = `<span class="fig-label">피규어 ${i}</span><span class="fig-val ${val > 0 ? 'active' : ''}">${val}개</span>`;
        figGrid.appendChild(figItem);
    }

    const totalDiv = document.createElement('div');
    totalDiv.className = 'fig-total';
    totalDiv.innerHTML = `총 피규어 개수: <span>${totalFigures}개</span>`;

    statsBlock.appendChild(figGrid);
    statsBlock.appendChild(totalDiv);
    card.appendChild(statsBlock);

    return card;
}

// Render Account Link Points Card
function createLinkPointsCard(data) {
    const card = document.createElement('div');
    card.className = 'char-card link-points-card';

    const nameRow = document.createElement('div');
    nameRow.className = 'char-name-row';
    if (typeof char !== 'undefined' && char && char.name && typeof createHeroIconElement === 'function') {
        const iconImg = createHeroIconElement(char.name, char.slotNum, 26);
        if (iconImg) nameRow.appendChild(iconImg);
    }
    const nameSpan = document.createElement('span');
    nameSpan.className = 'char-name';
    nameSpan.textContent = '🔗 계정 링크포인트 현황';
    nameRow.appendChild(nameSpan);
    card.appendChild(nameRow);

    const statsBlock = document.createElement('div');
    statsBlock.className = 'char-stats-block';

    const linkGrid = document.createElement('div');
    linkGrid.className = 'link-points-grid';

    const newLinkTotal = parseInt(data.NEW_LINK_TOTAL) || 0;
    let totalLinkPoints = 0;
    let newHeroLinkCount = 0;
    for (let i = 1; i <= 70; i++) {
        const charName = LINK_NAME_MAPPING[i] || `캐릭터 ${i}`;
        const legacyVal = parseInt(data[`LINK_${i}`]) || 0;
        const hasNewVal = data[`NEW_LINK_${i}`] !== undefined && data[`NEW_LINK_${i}`] !== null;
        const newVal = hasNewVal ? (parseInt(data[`NEW_LINK_${i}`]) || 0) : null;
        totalLinkPoints += legacyVal;
        if (hasNewVal) newHeroLinkCount++;

        const linkItem = document.createElement('div');
        linkItem.className = 'link-item';
        const heroIcon = (typeof getHeroIconHtml === 'function') ? getHeroIconHtml(charName, i, 26) : '';
        if (hasNewVal) {
            linkItem.title = `v22 새 영웅 링크: ${formatNumber(newVal)}\n구(v21) 영웅 링크: ${formatNumber(legacyVal)}`;
            linkItem.innerHTML = `<span class="link-item-label">${heroIcon}${charName}</span><span class="link-item-val ${newVal > 0 ? 'active' : ''}">${formatNumber(newVal)}</span>`;
        } else {
            linkItem.title = newLinkTotal > 0
                ? `구(v21) 영웅 링크: ${formatNumber(legacyVal)}\n(v22에서 해당 캐릭터로 저장 시 새 영웅 링크로 갱신됩니다)`
                : `구(v21) 영웅 링크: ${formatNumber(legacyVal)}`;
            const legacyTag = (newLinkTotal > 0 && legacyVal > 0)
                ? `<small style="font-size:0.7rem;color:var(--text-muted);margin-right:3px;">(구)</small>`
                : '';
            linkItem.innerHTML = `<span class="link-item-label">${heroIcon}${charName}</span><span class="link-item-val ${legacyVal > 0 ? 'active' : ''}">${legacyTag}${formatNumber(legacyVal)}</span>`;
        }
        linkGrid.appendChild(linkItem);
    }

    const totalDiv = document.createElement('div');
    totalDiv.className = 'link-total';
    if (newLinkTotal > 0) {
        totalDiv.innerHTML = `
            <div>총 링크 포인트 (v22): <span>${formatNumber(newLinkTotal)}</span></div>
            <div style="font-size:0.8rem; color:var(--text-muted); margin-top:4px; font-weight:400;">
                구(v21) 링크 합계: ${formatNumber(totalLinkPoints)} · 새 영웅 링크 확인됨 ${newHeroLinkCount}명 (최근 저장 로그 기준)
            </div>
        `;
    } else {
        totalDiv.innerHTML = `총 링크 포인트: <span>${formatNumber(totalLinkPoints)}</span>`;
    }

    statsBlock.appendChild(linkGrid);
    statsBlock.appendChild(totalDiv);
    card.appendChild(statsBlock);

    return card;
}

// Render Character Card
function createCharacterCard(char) {
    const card = document.createElement('div');
    card.className = 'char-card';
    const spTheme = (typeof getSpecialCardTheme === 'function' && typeof char !== 'undefined' && char) ? getSpecialCardTheme(char.nicName || window.currentSearchNicName, char.name, char.slotNum) : null;
    if (spTheme) card.classList.add(spTheme.className);

    // Name Row
    const nameRow = document.createElement('div');
    nameRow.className = 'char-name-row';
    if (typeof char !== 'undefined' && char && char.name && typeof createHeroIconElement === 'function') {
        const iconImg = createHeroIconElement(char.name, char.slotNum, 52);
        if (iconImg) {
            const iconWrapper = document.createElement('span');
            iconWrapper.className = 'char-avatar-clickable';
            iconWrapper.title = '클릭 시 장비현황 팝업 (기본/장비 전환 가능)';
            iconWrapper.onclick = (e) => {
                e.stopPropagation();
                openPersonalCharPopup(char.slotNum, 'equip');
            };
            iconWrapper.appendChild(iconImg);
            nameRow.appendChild(iconWrapper);
        }
    }

    // Name color: green if attended today
    const nameSpan = document.createElement('span');
    nameSpan.className = char.isTodaySave ? 'char-name char-name--attended' : 'char-name';
    nameSpan.textContent = char.name;
    if (typeof char !== 'undefined' && char && typeof getSpecialCardTheme === 'function') {
        const theme = getSpecialCardTheme(char.nicName || window.currentSearchNicName, char.name, char.slotNum);
        if (theme) {
            setTimeout(() => {
                if (!nameRow.querySelector('.' + theme.badgeClass)) {
                    const hBadge = document.createElement('span');
                    hBadge.className = theme.badgeClass;
                    hBadge.textContent = theme.badgeText;
                    nameRow.appendChild(hBadge);
                }
            }, 0);
        }
    }
    nameRow.appendChild(nameSpan);
    const mastery = getMasteryInfo(char);
    if (mastery.isAllMaxed) card.classList.add('char-card-all-maxed');
    else if (mastery.count >= 1) card.classList.add('char-card-mastery-' + mastery.count);
    const borderTag = createBorderTagElement(mastery);
    if (borderTag) card.appendChild(borderTag);

    if (char.isCorrupted) {
        const errorBadge = document.createElement('span');
        errorBadge.className = 'char-error-badge';
        errorBadge.textContent = '오류';
        nameRow.appendChild(errorBadge);
    }
    if (char.isLatestSave) {
        const latestBadge = document.createElement('span');
        latestBadge.className = 'char-latest-badge char-latest-top';
        latestBadge.textContent = '제일마지막저장';
        nameRow.appendChild(latestBadge);
    }
    if (char.isTodaySave) {
        const attendBadge = document.createElement('span');
        attendBadge.className = 'char-attend-badge';
        attendBadge.textContent = '출첵완';
        nameRow.appendChild(attendBadge);
    } else if (char.missedDays > 0) {
        const missedBadge = document.createElement('span');
        const maxDays = 14 + (char.ttType !== undefined ? char.ttType : 2);
        const ratio = char.missedDays / maxDays;
        const severity = ratio >= 0.7 ? 'high' : ratio >= 0.4 ? 'mid' : 'low';
        missedBadge.className = `char-missed-badge char-missed-${severity}`;
        missedBadge.textContent = `${char.missedDays}d`;
        missedBadge.title = `미접속 ${char.missedDays}일 (상한 ${maxDays}일)`;
        nameRow.appendChild(missedBadge);
    }
    card.appendChild(nameRow);

    // Body container holding two halves
    const bodyContainer = document.createElement('div');
    bodyContainer.className = 'char-card-body';

    // Left Column (Standard Stats)
    const leftCol = document.createElement('div');
    leftCol.className = 'char-card-left';

    // 6대 마스터 조건 판정
    const isLvlMaxed = mastery.isLvlMaxed;
    const isAdvMaxed = mastery.isAdvMaxed;
    const isCpMaxedForAll = mastery.isCpMaxed;
    const isStarMaxed = mastery.isStarMaxed;
    const isLimitMaxed = mastery.isLimitMaxed;
    const isOwnStrMaxed = mastery.isOwnStrMaxed;
    const isOwnAgiMaxed = mastery.isOwnAgiMaxed;
    const isOwnIntMaxed = mastery.isOwnIntMaxed;
    const isAllMaxed = mastery.isAllMaxed;

    // Level
    const baseName = LINK_NAME_MAPPING[char.slotNum];
    const maxSpd = (MAX_SPEED_MAPPING[char.name] !== undefined ? MAX_SPEED_MAPPING[char.name] : (MAX_SPEED_MAPPING[baseName] !== undefined ? MAX_SPEED_MAPPING[baseName] : '-'));
    const lvlDiv = document.createElement('div');
    lvlDiv.className = 'char-level';
    lvlDiv.innerHTML = `<span class="stat-label">레벨:</span> <span class="stat-value ${isLvlMaxed ? 'stat-val-maxed' : ''}">${formatNumber(char.level)}</span> <span style="font-size:0.75rem; color:var(--text-muted); margin-left:6px;">(최대공속: ${maxSpd})</span>`;
    leftCol.appendChild(lvlDiv);

    // Adventure
    const advDiv = document.createElement('div');
    advDiv.className = 'char-adventure';
    const stageName = getAdventureStage(char.adventure);
    advDiv.innerHTML = `<span class="stat-label">모험:</span> <span class="stat-value ${isAdvMaxed ? 'stat-val-maxed' : ''}">${formatNumber(char.adventure)} (${stageName})</span>`;
    leftCol.appendChild(advDiv);

    // Row 1: 공격력, 방어력, 기
    const row1 = document.createElement('div');
    row1.className = 'stat-row-3col';
    row1.innerHTML = `
        <span><span class="stat-label">공격력:</span> <span class="stat-value">${formatNumber(char.attack)}</span></span>
        <span><span class="stat-label">방어력:</span> <span class="stat-value">${formatNumber(char.defense)}</span></span>
        <span><span class="stat-label">기:</span> <span class="stat-value">${formatNumber(char.ki)}</span></span>
    `;
    leftCol.appendChild(row1);

    // Row 2: 체력, 공속, 불굴
    const row2 = document.createElement('div');
    row2.className = 'stat-row-3col';
    row2.innerHTML = `
        <span><span class="stat-label">체력:</span> <span class="stat-value">${formatNumber(char.hp)}</span></span>
        <span><span class="stat-label">공속:</span> <span class="stat-value">${formatNumber(char.speed)}</span></span>
        <span><span class="stat-label">불굴:</span> <span class="stat-value">${formatNumber(char.fortitude)}</span></span>
    `;
    leftCol.appendChild(row2);

    const cpValue = typeof char.cp === 'string' ? parseInt(char.cp.replace(/,/g, '')) : parseInt(char.cp);
    const isCpMaxed = (cpValue || 0) >= 700000;
    const cpRow = document.createElement('div');
    cpRow.className = 'char-cp';
    let cpHtml = `<span class="stat-label">투력:</span> <span class="stat-value ${isCpMaxed ? 'cp-maxed-completed' : ''}">${formatNumber(char.cp)}</span>`;
    if (char.awakeningLevel > 0) {
        cpHtml += `<span class="char-awakening-badge"><span class="stat-label">각성:</span> <span class="stat-value">${char.awakeningLevel}</span></span>`;
    }
    if (char.fusionAwakening && char.fusionAwakening.level > 0) {
        cpHtml += `<span class="char-awakening-badge char-fusion-awakening-badge"><span class="stat-label">${char.fusionAwakening.name}:</span> <span class="stat-value">${char.fusionAwakening.level}</span></span>`;
    }
    cpRow.innerHTML = cpHtml;
    leftCol.appendChild(cpRow);

    // Limit Block
    if (char.limit !== undefined && char.limit !== null) {
        const limitBlock = document.createElement('div');
        limitBlock.className = 'char-limit-block';

        const limitHeader = document.createElement('div');
        limitHeader.className = 'limit-title';
        limitHeader.innerHTML = `<span class="stat-label">극한:</span> <span class="stat-value ${isLimitMaxed ? 'stat-val-maxed' : ''}">${formatNumber(char.limit)}</span> <small style="font-size:0.7rem; color:var(--text-muted); font-weight:normal;">(<span class="stat-value">${formatNumber(char.limitPt)}</span>pt)</small>`;
        limitBlock.appendChild(limitHeader);

        const limitStats = document.createElement('div');
        limitStats.className = 'stat-row';
        limitStats.innerHTML = `<span><span class="stat-label">근력:</span> <span class="stat-value">${formatNumber(char.strength)}</span></span><span class="alt-value"><span class="stat-label">근성:</span> <span class="stat-value">${formatNumber(char.grit)}</span></span>`;
        limitBlock.appendChild(limitStats);

        const limitStats2 = document.createElement('div');
        limitStats2.className = 'stat-row';
        limitStats2.innerHTML = `<span><span class="stat-label">탐구:</span> <span class="stat-value">${formatNumber(char.search)}</span></span><span class="alt-value"><span class="stat-label">행운:</span> <span class="stat-value">${formatNumber(char.luck)}</span></span>`;
        limitBlock.appendChild(limitStats2);

        leftCol.appendChild(limitBlock);
    }

    bodyContainer.appendChild(leftCol);

    card.appendChild(bodyContainer);

    // Bottom Stats Section: 
    const isOwnMaxed = (parseInt(char.str)||0) >= (parseInt(char.maxOwnStat)||0) &&
                       (parseInt(char.agi)||0) >= (parseInt(char.maxOwnStat)||0) &&
                       (parseInt(char.intVal)||0) >= (parseInt(char.maxOwnStat)||0);
    const isFriendMaxed = (parseInt(char.friendStr)||0) >= (parseInt(char.maxFriendStat)||0) &&
                          (parseInt(char.friendAgi)||0) >= (parseInt(char.maxFriendStat)||0) &&
                          (parseInt(char.friendInt)||0) >= (parseInt(char.maxFriendStat)||0);
    const ownMaxedClass = isOwnMaxed ? 'stat-maxed-completed' : '';
    const friendMaxedClass = isFriendMaxed ? 'stat-maxed-completed' : '';

    const bottomStats = document.createElement('div');
    bottomStats.className = 'char-card-bottom-stats';
    bottomStats.innerHTML = `
        <div class="bottom-stats-col">
            <div class="stats-col-title">영웅</div>
            <div class="stat-row ${ownMaxedClass}"><span class="val-str"><span class="stat-label">힘:</span> <span class="stat-value ${parseInt(char.str.toString().replace(/,/g, '')) >= parseInt(char.maxOwnStat.toString().replace(/,/g, '')) ? 'stat-val-maxed' : ''}">${formatStatWithMax(char.str, char.maxOwnStat)}</span></span></div>
            <div class="stat-row ${ownMaxedClass}"><span class="val-agi"><span class="stat-label">민:</span> <span class="stat-value ${parseInt(char.agi.toString().replace(/,/g, '')) >= parseInt(char.maxOwnStat.toString().replace(/,/g, '')) ? 'stat-val-maxed' : ''}">${formatStatWithMax(char.agi, char.maxOwnStat)}</span></span></div>
            <div class="stat-row ${ownMaxedClass}"><span class="val-int"><span class="stat-label">지:</span> <span class="stat-value ${parseInt(char.intVal.toString().replace(/,/g, '')) >= parseInt(char.maxOwnStat.toString().replace(/,/g, '')) ? 'stat-val-maxed' : ''}">${formatStatWithMax(char.intVal, char.maxOwnStat)}</span></span></div>
            <div style="border-top:1px dashed var(--border-card); margin-top:4px; padding-top:4px; display:flex; flex-direction:column; gap:2px;">
                <div><span class="stat-label">성급:</span> <span class="stat-value val-star ${isStarMaxed ? 'stat-val-maxed' : ''}">${char.starGrade}</span></div>
                <div title="정예장비 도감 Lv: ${char.eliteDogam || 0}"><span class="stat-label">도감:</span> <span class="stat-value val-dogam">${char.eliteDogam > 0 ? formatNumber(char.eliteDogam) : '-'}</span></div>
                <div><span class="stat-label">자동선두:</span> <span class="stat-value val-autosundu">${formatNumber(char.doGam)}</span></div>
            </div>
        </div>
        <div class="bottom-stats-col">
            <div class="stats-col-title friend-name-text">${char.friendName && char.friendName !== '친구' && typeof getHeroIconHtml === 'function' ? getHeroIconHtml(char.friendName, null, 18, true) : ''}${char.friendName}</div>
            <div class="stat-row ${friendMaxedClass}"><span class="val-str"><span class="stat-label">힘:</span> <span class="stat-value ${parseInt(char.friendStr.toString().replace(/,/g, '')) >= parseInt(char.maxFriendStat.toString().replace(/,/g, '')) ? 'stat-val-maxed' : ''}">${formatStatWithMax(char.friendStr, char.maxFriendStat)}</span></span></div>
            <div class="stat-row ${friendMaxedClass}"><span class="val-agi"><span class="stat-label">민:</span> <span class="stat-value ${parseInt(char.friendAgi.toString().replace(/,/g, '')) >= parseInt(char.maxFriendStat.toString().replace(/,/g, '')) ? 'stat-val-maxed' : ''}">${formatStatWithMax(char.friendAgi, char.maxFriendStat)}</span></span></div>
            <div class="stat-row ${friendMaxedClass}"><span class="val-int"><span class="stat-label">지:</span> <span class="stat-value ${parseInt(char.friendInt.toString().replace(/,/g, '')) >= parseInt(char.maxFriendStat.toString().replace(/,/g, '')) ? 'stat-val-maxed' : ''}">${formatStatWithMax(char.friendInt, char.maxFriendStat)}</span></span></div>
            <div style="border-top:1px dashed var(--border-card); margin-top:4px; padding-top:4px; display:flex; flex-direction:column; gap:2px;">
                <div><span class="stat-label">금화:</span> <span class="stat-value val-gold">${formatNumber(char.gold)}</span></div>
                <div><span class="stat-label">금괴:</span> <span class="stat-value val-goldbar">${formatNumber(char.goldBars)}</span></div>
                <div><span class="stat-label">블다:</span> <span class="stat-value val-bluedia">${formatNumber(char.blueDiamonds)}</span></div>
            </div>
        </div>
    `;
    card.appendChild(bottomStats);

    // 보조 정보 (블다 밑: 서포터, 피규어, 배낭이름, 무한탑)
    const auxBlock = document.createElement('div');
    auxBlock.className = 'char-aux-block';
    const towerRowHtml = (char.towerBest && char.towerBest > 0)
        ? `<div class="char-aux-row"><span class="stat-label">🗼 무한탑:</span> <span class="stat-value val-tower">최고 ${formatNumber(char.towerBest)}층</span></div>`
        : '';
    auxBlock.innerHTML = `
        <div class="char-aux-row"><span class="stat-label">서포터:</span> <span class="stat-value val-supporter">${char.supporterName || '-'}</span></div>
        <div class="char-aux-row"><span class="stat-label">피규어:</span> <span class="stat-value val-figure">${char.figureName || '-'}</span></div>
        <div class="char-aux-row"><span class="stat-label">배낭:</span> <span class="stat-value val-bagname">${char.bagName || '-'}</span></div>
        ${towerRowHtml}
    `;
    card.appendChild(auxBlock);

    return card;
}

// Fetch player rankings and update ranks in the independent ranks summary card (3 lines 1 column)
async function updatePlayerRanksInHeader(nickname) {
    const userRankVal = document.getElementById('header-user-rank');
    const contribRankVal = document.getElementById('header-contrib-rank');
    const passionRankVal = document.getElementById('header-passion-rank');
    const towerRankVal = document.getElementById('header-tower-rank');
    
    // Set default empty state to "--"
    if (userRankVal) userRankVal.textContent = '--';
    if (contribRankVal) contribRankVal.textContent = '--';
    if (passionRankVal) passionRankVal.textContent = '--';
    if (towerRankVal) towerRankVal.textContent = '--';

    try {
        const cleanNickname = nickname.toLowerCase().trim();
        
        // Fetch all four boards in parallel
        const [resUser, resContrib, resPassion, resTower] = await Promise.all([
            fetch('/api/rankings?board=' + encodeURIComponent('유저랭킹')).then(r => r.json()).catch(() => ({})),
            fetch('/api/rankings?board=' + encodeURIComponent('기여랭킹')).then(r => r.json()).catch(() => ({})),
            fetch('/api/rankings?board=' + encodeURIComponent('열정랭킹')).then(r => r.json()).catch(() => ({})),
            fetch('/api/rankings?board=' + encodeURIComponent('무한탑랭킹')).then(r => r.json()).catch(() => ({}))
        ]);

        let userRank = -1;
        let contribRank = -1;
        let passionRank = -1;
        let towerRank = -1;

        if (resUser.success && resUser.rankings) {
            const found = resUser.rankings.find(r => r.nicname.toLowerCase().trim() === cleanNickname);
            if (found) userRank = found.rank;
        }
        if (resContrib.success && resContrib.rankings) {
            const found = resContrib.rankings.find(r => r.nicname.toLowerCase().trim() === cleanNickname);
            if (found) contribRank = found.rank;
        }
        if (resPassion.success && resPassion.rankings) {
            const found = resPassion.rankings.find(r => r.nicname.toLowerCase().trim() === cleanNickname);
            if (found) passionRank = found.rank;
        }
        if (resTower.success && resTower.rankings) {
            const found = resTower.rankings.find(r => r.nicname.toLowerCase().trim() === cleanNickname);
            if (found) towerRank = found.rank;
        }

        // Render values
        if (userRankVal) {
            userRankVal.textContent = userRank !== -1 ? `${userRank}위` : '--';
        }
        if (contribRankVal) {
            contribRankVal.textContent = contribRank !== -1 ? `${contribRank}위` : '--';
        }
        if (passionRankVal) {
            passionRankVal.textContent = passionRank !== -1 ? `${passionRank}위` : '--';
        }
        if (towerRankVal) {
            towerRankVal.textContent = towerRank !== -1 ? `${towerRank}위` : '--';
        }
    } catch (e) {
        console.error("Failed to update player ranks in header:", e);
    }
}

let currentFetchId = 0;

// Fetch and Display Logs
async function fetchAndRenderLogs(nicName) {
    const fetchId = ++currentFetchId;

    // UI transition
    loadingSpinner.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    playerProfile.classList.add('hidden');

    const warningEl = document.getElementById('corruption-warning');
    if (warningEl) {
        warningEl.classList.add('hidden');
    }

    // Clear columns
    for (let key in columns) {
        if (columns[key]) columns[key].innerHTML = '';
    }

    try {
        const response = await fetch(`/api/logs?nicName=${encodeURIComponent(nicName)}`);
        if (!response.ok) {
            if (response.status === 502 || response.status === 504) {
                throw new Error("서버가 시작 중이거나 응답 지연입니다. 10~20초 후 다시 시도해주세요.");
            }
            throw new Error(`서버 응답 오류 (코드: ${response.status})`);
        }
        let result;
        try {
            result = await response.json();
        } catch(jsonErr) {
            throw new Error("데이터 수신 오류 (서버 준비 중입니다. 잠시 후 다시 시도해주세요)");
        }

        // Stale or cancelled request check
        if (fetchId !== currentFetchId) {
            return;
        }

        if (!result.success) {
            throw new Error(result.error || '데이터 조회에 실패했습니다.');
        }

        if (result.max_adventure) {
            window.serverMaxAdventure = Math.max(window.serverMaxAdventure || 0, parseInt(result.max_adventure) || 0);
        }
        window.currentSearchNicName = result.nicName || nicName;
        try {
            localStorage.setItem('DRR_LAST_SEARCHED_USER', result.nicName || nicName);
        } catch(e) {}

        // 프레임 장비 모듈 데이터 동기화
        if (typeof window.updateFrameEquipData === 'function') {
            window.updateFrameEquipData(result.data);
        }

        const data = result.data;

        // 1. Render Player Header Metrics
        const playerNameEl = document.getElementById('player-name');
        playerNameEl.textContent = result.nicName;
        playerProfile.classList.remove('special-profile-1m60cm', 'special-profile-jyh10');
        if (typeof getSpecialProfileTheme === 'function') {
            const spProfile = getSpecialProfileTheme(result.nicName);
            if (spProfile) {
                playerProfile.classList.add(spProfile.className);
                if (spProfile.badgeClass && spProfile.badgeText) {
                    const spBadge = document.createElement('span');
                    spBadge.className = spProfile.badgeClass;
                    spBadge.textContent = spProfile.badgeText;
                    playerNameEl.appendChild(spBadge);
                }
            }
        }

        window.currentSearchNicName = result.nicName;
        updatePlayerRanksInHeader(result.nicName);

        const rawRankScore = parseInt(data.RANK_SCORE) || 0;
        const rankScore = rawRankScore < 0 ? (rawRankScore + 4294967296) : rawRankScore;
        
        // Render TT_TYPE1 (등급) in place of player-tier (removing Bronze/Diamond tiers)
        const ttType = data.TT_TYPE1 !== undefined ? data.TT_TYPE1 : '-';
        const ttGradeName = TT_GRADE_MAPPING[ttType] || `등급 ${ttType}`;
        
        const GRADE_ICONS = {
            0: '⚙️',   // 아이언
            1: '🥉',   // 브론즈
            2: '🥈',   // 실버
            3: '🥇',   // 골드
            4: '💎',   // 다이아
            5: '🔮',   // 마스터
            6: '🌟',   // 그랜드
            7: '🏆',   // 챌린저
            8: '🃏',   // 조커
            9: '👑',   // 로얄
            10: '⚡',  // G.O.D
            11: '🔥'   // SUPER G.O.D
        };
        const gradeIcon = GRADE_ICONS[ttType] || '🏆';

        document.getElementById('player-tier').textContent = ttGradeName;
        document.getElementById('tier-icon').textContent = gradeIcon;

        const gradeBadgeEl = document.getElementById('player-tt-grade');
        if (gradeBadgeEl) {
            gradeBadgeEl.style.display = 'none';
        }

        document.getElementById('stat-special-point').textContent = formatNumber(data.SPECIAL_POINT || 0);
        const angelPointVal = data.ANGEL_POINT !== undefined ? (parseInt(data.ANGEL_POINT) || 0) : (parseInt(data.AP) || 0);
        const angelTierLabel = angelPointVal >= 1500 ? '세라핌' : (angelPointVal >= 700 ? '대천사' : (angelPointVal >= 300 ? '수호천사' : (angelPointVal >= 100 ? '견습천사' : '')));
        document.getElementById('stat-angel-point').textContent = angelTierLabel ? `${formatNumber(angelPointVal)} (${angelTierLabel})` : formatNumber(angelPointVal);
        document.getElementById('stat-rank-score').textContent = formatNumber(rankScore);
        document.getElementById('stat-season-point').textContent = formatNumber(data.SP || 0);
        document.getElementById('stat-rank-point').textContent = formatNumber(data.RANK_POINT || 0);
        applyPointHistoryTooltips(result.point_history || {}, data, result.user_map_version || result.latest_map_version || 'V21');
        // 블루다이아는 아래 캐릭터 데이터 복원 후 합산하여 대입함

        // Calculate Link Points (v22 새 총 링크 우선 표시, 구 링크는 툴팁 및 5억 자동출석 기준 유지)
        let linkPointSum = 0;
        for (let key in data) {
            if (key.startsWith('LINK_')) {
                linkPointSum += parseInt(data[key]) || 0;
            }
        }
        const newLinkTotal = parseInt(data.NEW_LINK_TOTAL) || 0;
        const statLinkEl = document.getElementById('stat-link-point');
        const linkWrapperEl = statLinkEl ? statLinkEl.closest('.link-point-wrapper') : null;
        if (statLinkEl) {
            if (newLinkTotal > 0) {
                statLinkEl.textContent = formatNumber(newLinkTotal);
                const tip = `v22 새 총 링크: ${formatNumber(newLinkTotal)}\n구(v21) 총 링크 합: ${formatNumber(linkPointSum)}`;
                statLinkEl.title = tip;
                if (linkWrapperEl) linkWrapperEl.title = tip;
            } else {
                statLinkEl.textContent = formatNumber(linkPointSum);
                const tip = `구(v21) 총 링크 합: ${formatNumber(linkPointSum)}\n(v22 저장 로그가 감지되면 새 총 링크로 자동 표시됩니다)`;
                statLinkEl.title = tip;
                if (linkWrapperEl) linkWrapperEl.title = tip;
            }
        }

        // Format Save Date
        document.getElementById('save-date').textContent = formatKoreanDate(result.latest_date);

        // 2. Decode Character Data
        const pdata1Arr = decodeBase64ToArray(data.PDATA1 || "").map(s => parseInt(s) || 0);
        const slotData = [];
        for (let key in data) {
            const match = key.match(/^DATA1_(\d+)$/);
            if (match) {
                const slotNum = match[1];
                const d1B64 = data[`DATA1_${slotNum}`];
                const d2B64 = data[`DATA2_${slotNum}`] || "";
                const d3B64 = data[`DATA3_${slotNum}`] || "";

                const d1 = decodeBase64ToArray(d1B64);
                const d2 = decodeBase64ToArray(d2B64);
                const d3 = decodeBase64ToArray(d3B64);

                if (d1.length > 72) {
                    const isCorrupted = d1.length !== 97 || (d1[0] !== "" && !/^\d+$/.test(d1[0]));
                    const charId = parseInt(d1[2]);

                    const slotNumInt = parseInt(slotNum);

                    let level = 0;
                    const rawLvlVal = parseInt(d1[17]) || 0;
                    const expVal = parseInt(d1[3]) || 0;

                    const expLvl = Math.floor(Math.sqrt(expVal / 25));
                    const rawLvlCalculated = Math.floor(rawLvlVal / 3.28);

                    if (Math.abs(rawLvlCalculated - expLvl) > 100) {
                        level = expLvl;
                    } else {
                        level = rawLvlCalculated;
                    }

                    const adv = parseInt(d1[16]) || 0;
                    const upgVal = parseInt(d1[72]) || 0;
                    const upgrade = upgVal >= 150 ? upgVal - 228 : upgVal;
                    const cp = parseInt(d1[55]) || 0;

                    // Stats
                    const attack = parseInt(d1[33]) || 0;
                    const defense = parseInt(d1[34]) || 0;
                    const ki = parseInt(d1[35]) || 0;
                    const hp = parseInt(d1[36]) || 0;
                    const speed = parseInt(d1[37]) || 0;
                    const awakening = parseInt(d1[38]) || 0;

                    const fortitude = d2.length > 12 ? parseInt(d2[12]) || 0 : 0;

                    // Limit Block
                    let limit = null, limitPt = 0, strength = 0, grit = 0, search = 0, luck = 0, saveDate = 0;
                    if (d3.length > 5) {
                        limit = parseInt(d3[0]) || 0;
                        limitPt = parseInt(d3[1]) || 0;
                        strength = parseInt(d3[2]) || 0;
                        grit = parseInt(d3[3]) || 0;
                        search = parseInt(d3[4]) || 0;
                        luck = parseInt(d3[5]) || 0;
                        saveDate = parseInt(d3[6]) || 0;
                    }

                    const myItems = [4, 6, 8, 10, 12, 14].map(idx => parseInt(d1[idx]) || 0).filter(id => id > 0);
                    const friendItems = [40, 42, 44, 46, 48, 50].map(idx => parseInt(d1[idx]) || 0).filter(id => id > 0);

                    let backpackItems = [];
                    // 창고배낭1~4: d1[71~82], d1[83~94], d2[14~25], d2[26~37] (각 6쌍)
                    let warehouseBags = [[], [], [], []];
                    // 후원창고배낭1~4: d2[38~49], d2[50~61], d2[62~73], d2[74~85] (각 6쌍)
                    let sponsorWarehouseBags = [[], [], [], []];

                    if (d1.length >= 95) {
                        // 진짜 개인 배낭 (기존의 warehouseItems)
                        const whStartIdx = 21;
                        for (let idx = whStartIdx; idx < 33; idx += 2) {
                            const itemId = parseInt(d1[idx]) || 0;
                            const count = parseInt(d1[idx + 1]) || 0;
                            if (itemId > 0 && count > 0) {
                                backpackItems.push({ id: itemId, count: count });
                            }
                        }

                        // 창고배낭 1 (d1[71~82])
                        for (let idx = 71; idx < 83; idx += 2) {
                            const itemId = parseInt(d1[idx]) || 0;
                            const count = parseInt(d1[idx + 1]) || 0;
                            if (itemId > 0) {
                                warehouseBags[0].push({ id: itemId, count: count });
                            }
                        }

                        // 창고배낭 2 (d1[83~94])
                        for (let idx = 83; idx < 95; idx += 2) {
                            const itemId = parseInt(d1[idx]) || 0;
                            const count = parseInt(d1[idx + 1]) || 0;
                            if (itemId > 0) {
                                warehouseBags[1].push({ id: itemId, count: count });
                            }
                        }
                    } else if (d1.length >= 88) {
                        // 진짜 개인 배낭 (기존의 warehouseItems)
                        const whStartIdx = 14;
                        for (let idx = whStartIdx; idx < 26; idx += 2) {
                            const itemId = parseInt(d1[idx]) || 0;
                            const count = parseInt(d1[idx + 1]) || 0;
                            if (itemId > 0 && count > 0) {
                                backpackItems.push({ id: itemId, count: count });
                            }
                        }

                        // 창고배낭 1 (d1[64~75])
                        for (let idx = 64; idx < 76; idx += 2) {
                            const itemId = parseInt(d1[idx]) || 0;
                            const count = parseInt(d1[idx + 1]) || 0;
                            if (itemId > 0) {
                                warehouseBags[0].push({ id: itemId, count: count });
                            }
                        }

                        // 창고배낭 2 (d1[76~87])
                        for (let idx = 76; idx < 88; idx += 2) {
                            const itemId = parseInt(d1[idx]) || 0;
                            const count = parseInt(d1[idx + 1]) || 0;
                            if (itemId > 0) {
                                warehouseBags[1].push({ id: itemId, count: count });
                            }
                        }
                    }

                    // 창고배낭 3 (d2[14~25])
                    if (d2.length >= 26) {
                        for (let idx = 14; idx < 26; idx += 2) {
                            const itemId = parseInt(d2[idx]) || 0;
                            const count = parseInt(d2[idx + 1]) || 0;
                            if (itemId > 0) {
                                warehouseBags[2].push({ id: itemId, count: count });
                            }
                        }
                    }

                    // 창고배낭 4 (d2[26~37])
                    if (d2.length >= 38) {
                        for (let idx = 26; idx < 38; idx += 2) {
                            const itemId = parseInt(d2[idx]) || 0;
                            const count = parseInt(d2[idx + 1]) || 0;
                            if (itemId > 0) {
                                warehouseBags[3].push({ id: itemId, count: count });
                            }
                        }
                    }

                    // 후원창고배낭 1~4 파싱 (d2[38~85], 각 배낭당 6쌍=12인덱스)
                    for (let bagIdx = 0; bagIdx < 4; bagIdx++) {
                        const bagStart = 38 + bagIdx * 12;
                        const bagEnd = bagStart + 12;
                        if (d2.length >= bagEnd) {
                            for (let idx = bagStart; idx < bagEnd; idx += 2) {
                                const itemId = parseInt(d2[idx]) || 0;
                                const count = parseInt(d2[idx + 1]) || 0;
                                if (itemId > 0) {
                                    sponsorWarehouseBags[bagIdx].push({ id: itemId, count: count });
                                }
                            }
                        }
                    }

                    // Item enhancement stats from d2: even idx=max, odd idx=current
                    const item1Max = d2.length > 14 ? parseInt(d2[14]) || 0 : 0;
                    const item1Cur = d2.length > 15 ? parseInt(d2[15]) || 0 : 0;
                    const item2Max = d2.length > 16 ? parseInt(d2[16]) || 0 : 0;
                    const item2Cur = d2.length > 17 ? parseInt(d2[17]) || 0 : 0;
                    const item3Max = d2.length > 18 ? parseInt(d2[18]) || 0 : 0;
                    const item3Cur = d2.length > 19 ? parseInt(d2[19]) || 0 : 0;
                    const fItem1Max = d2.length > 20 ? parseInt(d2[20]) || 0 : 0;
                    const fItem1Cur = d2.length > 21 ? parseInt(d2[21]) || 0 : 0;
                    const fItem2Max = d2.length > 22 ? parseInt(d2[22]) || 0 : 0;
                    const fItem2Cur = d2.length > 23 ? parseInt(d2[23]) || 0 : 0;
                    const fItem3Max = d2.length > 24 ? parseInt(d2[24]) || 0 : 0;
                    const fItem3Cur = d2.length > 25 ? parseInt(d2[25]) || 0 : 0;
                    // doGam from d3[9]
                    const doGam = d3.length > 9 ? parseInt(d3[9]) || 0 : 0;
                    // eliteDogam (정예장비 도감Lv) from d1[70]
                    const eliteDogam = d1.length > 70 ? (parseInt(d1[70]) || 0) : 0;

                    const str = d1.length > 18 ? (parseInt(d1[18]) || 0) : 0;
                    const agi = d1.length > 19 ? (parseInt(d1[19]) || 0) : 0;
                    const intVal = d1.length > 20 ? (parseInt(d1[20]) || 0) : 0;
                    const friendStr = d1.length > 52 ? (parseInt(d1[52]) || 0) : 0;
                    const friendAgi = d1.length > 53 ? (parseInt(d1[53]) || 0) : 0;
                    const friendInt = d1.length > 54 ? (parseInt(d1[54]) || 0) : 0;
                    const friendSlot = d1.length > 95 ? (parseInt(d1[95]) || 0) : 0;
                    const friendExp = d1.length > 39 ? (parseInt(d1[39]) || 0) : 0;
                    const friendLevel = Math.floor(Math.sqrt(friendExp / 25));
                    const friendName = identifyFriendCharacter(d1B64, d2B64, data[`FRIEND_NAME_${slotNum}`]);
                    const supporterId = d1.length > 56 ? (parseInt(d1[56]) || 0) : 0;
                    const figureId = d2.length > 91 ? (parseInt(d2[91]) || 0) : 0;
                    const bagSkinId = d2.length > 13 ? (parseInt(d2[13]) || 0) : 0;
                    const supporterName = getSupporterName(supporterId);
                    const figureName = getFigureName(figureId);
                    const bagName = getBagSkinName(bagSkinId);
                    const dbtfArr = data.DBTF ? decodeBase64ToArray(data.DBTF).map(v => parseInt(v) || 0) : [];
                    const towerBest = (slotNumInt > 0 && slotNumInt <= dbtfArr.length) ? (dbtfArr[slotNumInt - 1] || 0) : 0;

                    const gold = d1.length > 0 ? (parseInt(d1[0]) || 0) : 0;
                    const goldBars = d1.length > 1 ? (parseInt(d1[1]) || 0) : 0;
                    const blueDiamonds = d2.length > 95 ? (parseInt(d2[95]) || 0) : 0;

                    const charName = data[`HERO_DISPLAY_NAME_${slotNum}`] || LINK_NAME_MAPPING[slotNumInt] || `캐릭터 ${charId}`;
                    const category = SLOT_CATEGORY_MAPPING[slotNumInt] || 'other';
                    const awakeningLevel = getAwakeningLevel(pdata1Arr, slotNumInt);
                    const fusionAwakening = getFusionAwakening(pdata1Arr, slotNumInt);

                    const ttType = data.TT_TYPE1 !== undefined ? parseInt(data.TT_TYPE1) : 2;
                    const mults = GRADE_MULTIPLIERS[ttType] || GRADE_MULTIPLIERS[2];
                    const maxOwnStat = (adv + 1) * mults.own;
                    const maxFriendStat = (adv + 1) * mults.friend;

                    const starGradeVal = d1.length > 95 ? (parseInt(d1[95]) || 0) : 0;
                    const starGrade = getStarGrade(starGradeVal);

                    slotData.push({
                        nicName: result.nicName,
                        slotNum: slotNumInt,
                        charId,
                        name: charName,
                        isCorrupted,
                        category,
                        level,
                        adventure: adv,
                        upgrade,
                        cp,
                        playtime: rawLvlVal,
                        attack,
                        defense,
                        ki,
                        hp,
                        speed,
                        awakening,
                        awakeningLevel,
                        fusionAwakening,
                        fortitude,
                        limit,
                        limitPt,
                        strength,
                        grit,
                        search,
                        luck,
                        saveDate,
                        myItems,
                        friendItems,
                        backpackItems,
                        warehouseBags,
                        sponsorWarehouseBags,
                        item1Max, item1Cur, item2Max, item2Cur, item3Max, item3Cur,
                        fItem1Max, fItem1Cur, fItem2Max, fItem2Cur, fItem3Max, fItem3Cur,
                        doGam,
                        eliteDogam,
                        str,
                        agi,
                        intVal,
                        friendStr,
                        friendAgi,
                        friendInt,
                        friendSlot,
                        friendLevel,
                        friendName,
                        supporterName,
                        figureName,
                        bagName,
                        towerBest,
                        maxOwnStat,
                        maxFriendStat,
                        gold,
                        goldBars,
                        blueDiamonds,
                        ttType,
                        starGrade
                    });
                }
            }
        }

        // 3. Keep only the latest data per unique slot number (which is fixed per character)
        const charactersBySlot = {};
        slotData.forEach(char => {
            const existing = charactersBySlot[char.slotNum];
            if (!existing || char.saveDate > existing.saveDate) {
                charactersBySlot[char.slotNum] = char;
            }
        });
        const uniqueCharacters = Object.values(charactersBySlot);
        window.currentUserCharacters = uniqueCharacters;
        window.currentRawData = result.data;
        if (typeof renderStorageTab === 'function') {
            renderStorageTab();
        }

        // 맵 버전별 올맥스 배지 갱신 (신버전 기준)
        const latestVer = result.latest_map_version || 'V21';
        const userVer = result.user_map_version || latestVer;
        window.latestMapVersion = latestVer;
        const gameVerNumEl = document.querySelector('.game-ver-num');
        const gameVerPillEl = document.querySelector('.game-version-pill');
        if (gameVerNumEl && latestVer) gameVerNumEl.textContent = latestVer;
        if (gameVerPillEl && latestVer) gameVerPillEl.title = `현재 플레이 중인 드래곤볼 RPG 맵 버전: ${latestVer}`;

        const mergedAllMaxVersions = syncUserAllMaxHistory(
            result.nicName,
            userVer,
            latestVer,
            uniqueCharacters,
            result.allmax_history || {}
        );
        const allMaxBadgesEl = document.getElementById('player-allmax-badges');
        if (allMaxBadgesEl) {
            allMaxBadgesEl.innerHTML = buildAllMaxBadgesHtml(mergedAllMaxVersions, latestVer);
        }

        // 모든 캐릭터의 블루다이아 합산하여 상단 프로필에 반영
        let totalBlueDiamonds = 0;
        uniqueCharacters.forEach(char => {
            totalBlueDiamonds += char.blueDiamonds || 0;
        });
        document.getElementById('stat-blue-diamond').textContent = formatNumber(totalBlueDiamonds);

        // 제일마지막저장 판별:
        // 1. AJAX 플레이 로그(result.latest_log_character) 매칭
        // 2. 매칭 실패 시 d3[6] saveDate 최댓값 (같은 날이면 slotNum 높은 캐릭터 우선)
        let latestChar = null;
        if (result.latest_log_character && uniqueCharacters.length > 0) {
            const matchedSlot = typeof getHeroSlotByName === 'function'
                ? getHeroSlotByName(result.latest_log_character)
                : null;
            if (matchedSlot !== null) {
                latestChar = uniqueCharacters.find(c => c.slotNum === matchedSlot) || null;
            }
        }

        if (!latestChar && uniqueCharacters.length > 0) {
            latestChar = uniqueCharacters.reduce((best, c) => {
                const cDate = c.saveDate || 0, bestDate = best.saveDate || 0;
                if (cDate !== bestDate) return cDate > bestDate ? c : best;
                return c.slotNum > best.slotNum ? c : best;
            });
        }


        // Helper to parse MM/DD/YYYY HH:MM:SS to epoch ms
        function parseFullDate(dateStr) {
            if (!dateStr) return 0;
            const match = dateStr.match(/^(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+):(\d+)$/);
            if (!match) return 0;
            const [_, month, day, year, hour, minute, second] = match.map(Number);
            return new Date(year, month - 1, day, hour, minute, second).getTime();
        }

        // Helper to convert YYYYMMDD integer to timestamp
        function yyyymmddToTimestamp(yyyymmdd) {
            if (!yyyymmdd) return 0;
            const s = String(yyyymmdd);
            if (s.length !== 8) return 0;
            const year = parseInt(s.slice(0, 4));
            const month = parseInt(s.slice(4, 6));
            const day = parseInt(s.slice(6, 8));
            return new Date(year, month - 1, day, 0, 0, 0).getTime();
        }

        // Helper to parse MM/DD/YYYY to YYYYMMDD integer
        function getYYYYMMDD(dateStr) {
            if (!dateStr) return 0;
            const match = dateStr.match(/^(\d+)\/(\d+)\/(\d+)/);
            if (!match) return 0;
            return parseInt(match[3] + match[1].padStart(2, '0') + match[2].padStart(2, '0'));
        }

        // fullSaveTime 계산: 슬롯 업로드 시각 vs 인게임 저장날짜(d3[6]) 일치 여부로 판별
        // - 일치: 해당 슬롯 파일이 실제 저장 직후 업로드된 것 → 초 단위 정밀도 사용
        // - 불일치: 자동저장이 이전 데이터를 오늘 날짜로 재업로드한 것 → d3[6] 날짜만 사용
        const slotDates = result.slot_dates || {};
        uniqueCharacters.forEach(c => {
            const dateStr = slotDates[String(c.slotNum)];
            if (dateStr && c.saveDate === getYYYYMMDD(dateStr)) {
                // 업로드 날짜 == 인게임 저장날짜 → 수동저장 직후 업로드 → 초 단위 시간 사용
                c.fullSaveTime = parseFullDate(dateStr);
            } else if (result.latest_date && c.saveDate === getYYYYMMDD(result.latest_date)) {
                // slot_dates에 없지만 최신 업로드 날짜와 인게임 날짜가 일치 → 같은 배치로 저장됨
                c.fullSaveTime = parseFullDate(result.latest_date);
            } else {
                // 날짜 불일치 → 자동저장이 과거 데이터를 재업로드한 것 → 날짜만 사용 (시간 정밀도 없음)
                c.fullSaveTime = yyyymmddToTimestamp(c.saveDate);
            }
        });

        // Sort characters: corrupted first, then today's saves, then by slotNum
        // saveDate format: YYYYMMDD integer (KST)
        const nowKST = new Date(Date.now() + 9 * 60 * 60 * 1000); // UTC → KST
        const todayYYYYMMDD = parseInt(
            nowKST.getUTCFullYear().toString() +
            String(nowKST.getUTCMonth() + 1).padStart(2, '0') +
            String(nowKST.getUTCDate()).padStart(2, '0')
        );

        // Flag: saved today
        uniqueCharacters.forEach(c => {
            c.isTodaySave = !c.isCorrupted && (c.saveDate || 0) >= todayYYYYMMDD && c.saveDate > 0;
        });

        uniqueCharacters.forEach(c => {
            c.isLatestSave = latestChar !== null && c === latestChar;
        });

        uniqueCharacters.sort((a, b) => {
            if (a.isCorrupted && !b.isCorrupted) return -1;
            if (!a.isCorrupted && b.isCorrupted) return 1;
            if (a.isLatestSave && !b.isLatestSave) return -1;
            if (!a.isLatestSave && b.isLatestSave) return 1;
            if (a.isTodaySave && !b.isTodaySave) return -1;
            if (!a.isTodaySave && b.isTodaySave) return 1;
            return a.slotNum - b.slotNum;
        });

        // Calculate missed attendance days per character
        // Max cap scales with grade: 아이언(0)=7, 브론즈(1)=8, 실버(2)=9, 골드(3)=10, ...
        // Monthly reset: on the 1st of each month, non-attended characters show full maxDays
        function yyyymmddToDate(yyyymmdd) {
            const s = String(yyyymmdd);
            return new Date(+s.slice(0,4), +s.slice(4,6) - 1, +s.slice(6,8));
        }
        const todayDate = yyyymmddToDate(todayYYYYMMDD);
        const isFirstOfMonth = String(todayYYYYMMDD).slice(6, 8) === '01';
        uniqueCharacters.forEach(c => {
            if (!c.saveDate || c.saveDate <= 0 || c.isCorrupted) {
                c.missedDays = 0;
                return;
            }
            const maxDays = 14 + (c.ttType !== undefined ? c.ttType : 2);
            // On the 1st of month → monthly reset: if not saved today, show full cap
            if (isFirstOfMonth && !c.isTodaySave) {
                c.missedDays = maxDays;
                return;
            }
            const savedDate = yyyymmddToDate(c.saveDate);
            const msPerDay = 24 * 60 * 60 * 1000;
            const daysSinceSave = Math.floor((todayDate - savedDate) / msPerDay);
            c.missedDays = Math.min(daysSinceSave, maxDays);
        });

        // Check for corrupted characters and display warning at the top
        const corruptedChars = uniqueCharacters.filter(char => char.isCorrupted);
        const warningEl = document.getElementById('corruption-warning');
        const corruptedCharsListEl = document.getElementById('corrupted-chars-list');
        if (warningEl && corruptedCharsListEl) {
            corruptedCharsListEl.innerHTML = '';
            if (corruptedChars.length > 0) {
                corruptedChars.forEach(char => {
                    const badge = document.createElement('span');
                    badge.className = 'corrupted-char-badge';
                    badge.textContent = char.name;
                    corruptedCharsListEl.appendChild(badge);
                });
                warningEl.classList.remove('hidden');
            } else {
                warningEl.classList.add('hidden');
            }
        }

        // Clear columns right before appending cards to prevent any duplication
        for (let key in columns) {
            if (columns[key]) columns[key].innerHTML = '';
        }

        // 4. Render cards to columns
        uniqueCharacters.forEach(char => {
            // Render stats cards to its specific category column (except basic, equip, bag)
            if (char.category !== 'basic' && char.category !== 'equip' && char.category !== 'bag') {
                const card = createCharacterCard(char);
                const col = columns[char.category] || columns['other'];
                if (col) col.appendChild(card);
            }

            // Render equipment card to the equip column for ALL characters
            const equipCard = createEquipmentCard(char);
            columns['equip'].appendChild(equipCard);

            // Render backpack card to the bag column for ALL characters
            const backpackCard = createBackpackCard(char);
            columns['bag'].appendChild(backpackCard);
        });

        // 4-1. 기본현황 렌더링 및 정렬 상태 초기화
        resetSortState();
        renderBasicCards(uniqueCharacters);
        applyBagSearch();

        // Render Account Figures Card in "기타" (Other) Tab at the top
        const figuresCard = createFiguresCard(data);
        columns['other'].insertBefore(figuresCard, columns['other'].firstChild);

        // Render Account Link Points Card in "링크" (Link) Tab
        const linkPointsCard = createLinkPointsCard(data);
        columns['link'].appendChild(linkPointsCard);

        // Render Attendance Tab (📅 출석체크)
        if (typeof renderAttendanceTab === 'function') {
            renderAttendanceTab(data, uniqueCharacters, linkPointSum);
        }

        // 5. Fill empty columns with placeholders
        for (let key in columns) {
            if (columns[key].children.length === 0) {
                columns[key].innerHTML = '<div class="empty-placeholder">캐릭터가 없습니다</div>';
            }
        }

        // Show profile
        playerProfile.classList.remove('hidden');

        // Show basic tab by default on load (PC only)
        switchTab('basic');

        // 모바일이면 모바일 뷰로 전환
        applyResponsiveLayout(uniqueCharacters, data, result, totalBlueDiamonds);

    } catch (e) {
        console.error(e);
        errorText.textContent = e.message || '오류가 발생했습니다.';
        errorMessage.classList.remove('hidden');
    } finally {
        loadingSpinner.classList.add('hidden');
    }
}

// Form Submission Event
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nicName = nicnameInput.value.trim();
    if (nicName) {
        // 고정 체크 상태면 검색 시 로컬 스토리지에 유저명 즉시 갱신 저장
        const pinCheckbox = document.getElementById('pin-checkbox');
        if (pinCheckbox && pinCheckbox.checked) {
            localStorage.setItem('DRR_SINGLE_PINNED_USER', nicName);
        }
        fetchAndRenderLogs(nicName);
    }
});

// Fetch and Render Rankings Page
async function fetchAndRenderRankings(boardName = '유저랭킹') {
    const colRank = columns['rank'];
    if (!colRank) return;

    // Dynamically update the section header text
    const rankHeader = document.querySelector('.rank-header');
    if (rankHeader) {
        rankHeader.textContent = boardName;
    }

    try {
        colRank.innerHTML = '<div class="loading-spinner"><div class="spinner"></div><p>랭킹 정보를 불러오는 중입니다...</p></div>';
        const [response, allMaxRes] = await Promise.all([
            fetch('/api/rankings?board=' + encodeURIComponent(boardName)),
            fetch('/api/allmax-history').then(r => r.json()).catch(() => null)
        ]);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.error || '랭킹 데이터를 가져오지 못했습니다.');
        }

        if (allMaxRes && allMaxRes.success) {
            window.allMaxUsersCache = allMaxRes.users || {};
            window.latestMapVersion = allMaxRes.latest_map_version || window.latestMapVersion || 'V21';
        }
        const allMaxUsers = window.allMaxUsersCache || {};
        const latestVer = window.latestMapVersion || 'V21';

        const rankings = result.rankings || [];
        if (rankings.length === 0) {
            colRank.innerHTML = '<div class="empty-placeholder">등록된 랭킹 정보가 없습니다.</div>';
            return;
        }

        colRank.innerHTML = '';

        // Slice into 3 ranges: 1-50, 51-100, 101-150
        const slices = [
            { label: '1위 ~ 50위', range: [0, 50] },
            { label: '51위 ~ 100위', range: [50, 100] },
            { label: '101위 ~ 150위', range: [100, 150] }
        ];

        let titleEmoji = '🏆';
        if (boardName === '기여랭킹') titleEmoji = '🎖️';
        else if (boardName === '열정랭킹') titleEmoji = '🔥';
        else if (boardName === '무한탑랭킹') titleEmoji = '🗼';

        const boardTitle = boardName === '유저랭킹' ? '유저 랭킹'
            : boardName === '기여랭킹' ? '기여 랭킹'
            : boardName === '열정랭킹' ? '열정 랭킹'
            : boardName === '무한탑랭킹' ? '무한탑 랭킹'
            : boardName;

        slices.forEach(slice => {
            const subRankings = rankings.slice(slice.range[0], slice.range[1]);
            if (subRankings.length === 0) return;

            // Create a card holding the rankings list
            const card = document.createElement('div');
            card.className = 'char-card rankings-card';

            const nameRow = document.createElement('div');
            nameRow.className = 'char-name-row';
    if (typeof char !== 'undefined' && char && char.name && typeof createHeroIconElement === 'function') {
        const iconImg = createHeroIconElement(char.name, char.slotNum, 26);
        if (iconImg) nameRow.appendChild(iconImg);
    }
            const nameSpan = document.createElement('span');
            nameSpan.className = 'char-name';
            nameSpan.textContent = `${titleEmoji} ${boardTitle} (${slice.label})`;
            nameRow.appendChild(nameSpan);
            card.appendChild(nameRow);

            const tableContainer = document.createElement('div');
            tableContainer.className = 'rankings-table-container';

            const table = document.createElement('table');
            table.className = 'rankings-table';

            // Table Header
            const thead = document.createElement('thead');
            
            let scoreHeader = '랭킹점수';
            if (boardName === '기여랭킹') scoreHeader = '기여도';
            else if (boardName === '열정랭킹') scoreHeader = '열정점수';
            else if (boardName === '무한탑랭킹') scoreHeader = '최고층';

            thead.innerHTML = `
                <tr>
                    <th style="width: 20%; text-align: center;">순위</th>
                    <th style="width: 50%; text-align: left;">닉네임</th>
                    <th style="width: 30%; text-align: right;">${scoreHeader}</th>
                </tr>
            `;
            table.appendChild(thead);

            // Table Body
            const tbody = document.createElement('tbody');
            const searchedNic = (window.currentSearchNicName || (document.getElementById('nicname') && document.getElementById('nicname').value.trim()) || localStorage.getItem('DRR_LAST_SEARCHED_USER') || '').trim().toLowerCase();

            subRankings.forEach(item => {
                const tr = document.createElement('tr');
                
                // Format rank with medals for top 3
                let rankDisplay = item.rank;
                const cleanNicLower = item.nicname ? item.nicname.trim().toLowerCase() : '';
                const allMaxEntry = allMaxUsers[cleanNicLower];
                const allMaxVers = _sortMapVersions(allMaxEntry ? allMaxEntry.versions : {});
                const hasLatestAllMax = Boolean(allMaxEntry && allMaxEntry.versions && allMaxEntry.versions[latestVer] && allMaxEntry.versions[latestVer].is_all_chars);
                const isMaster = hasLatestAllMax || (typeof isAllMaxMaster === 'function' && isAllMaxMaster(item.nicname)) || (cleanNicLower === '1m60cm');
                const isSearchedUser = searchedNic && (cleanNicLower === searchedNic);

                const rowClasses = [];
                if (isMaster) rowClasses.push('rank-row-1m60cm');
                if (isSearchedUser) rowClasses.push('rank-row-searched');
                if (rowClasses.length > 0) {
                    tr.className = rowClasses.join(' ');
                }

                const verBadgesHtml = allMaxVers.map(v => {
                    const info = allMaxEntry.versions[v];
                    const scope = `전캐릭(${info.count}/${info.total || info.count})`;
                    const isCur = (v === latestVer);
                    return `<span class="rank-allmax-ver-pill ${isCur ? 'is-latest' : ''}" title="${v} 맵 버전 전캐릭 올맥스 달성 (${scope})">👑 ${v} 올마스터</span>`;
                }).join('');

                const profileIconHtml = (cleanNicLower === '1m60cm')
                    ? `<img src="images/special/1m60cm_profile.png" alt="1m60cm" class="rank-profile-icon" onerror="this.style.display='none'">`
                    : '';
                const nickContent = `${profileIconHtml}${item.nicname}${verBadgesHtml}`;
                if (item.rank === 1) rankDisplay = '🥇';
                else if (item.rank === 2) rankDisplay = '🥈';
                else if (item.rank === 3) rankDisplay = '🥉';

                tr.innerHTML = `
                    <td style="text-align: center; font-weight: 800;" class="rank-num-${item.rank}">${rankDisplay}</td>
                    <td style="text-align: left;">
                        <span class="rank-nickname" data-nickname="${item.nicname}">${nickContent}${isSearchedUser ? ' <span class="rank-me-tag">📍 내 순위</span>' : ''}</span>
                    </td>
                    <td style="text-align: right; font-weight: 700; color: var(--cyan);">${formatNumber(item.score)}</td>
                `;
                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            tableContainer.appendChild(table);
            card.appendChild(tableContainer);

            colRank.appendChild(card);
        });

        // Add click events to nicknames for instant search
        colRank.querySelectorAll('.rank-nickname').forEach(el => {
            el.addEventListener('click', (e) => {
                const nickname = el.dataset.nickname || (e.target.closest('.rank-nickname') && e.target.closest('.rank-nickname').dataset.nickname) || e.target.dataset.nickname;
                if (nickname) {
                    nicnameInput.value = nickname;
                    fetchAndRenderLogs(nickname);
                }
            });
        });

    } catch (e) {
        console.error(e);
        colRank.innerHTML = `<div class="error-message"><p>랭킹 로드 중 오류가 발생했습니다: ${e.message}</p></div>`;
    }
}

// Load default lookup on page load (optional but helpful)
window.addEventListener('DOMContentLoaded', () => {
    // Set up tab button event listeners
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = btn.dataset.category;
            if (!category) return; // a 태그나 외부 링크 탭 제외
            switchTab(category);
            if (category === 'user-rank') {
                fetchAndRenderRankings('유저랭킹');
            } else if (category === 'contrib-rank') {
                fetchAndRenderRankings('기여랭킹');
            } else if (category === 'passion-rank') {
                fetchAndRenderRankings('열정랭킹');
            } else if (category === 'tower-rank') {
                fetchAndRenderRankings('무한탑랭킹');
            } else if (category === 'storage') {
                if (typeof window.renderStorageTab === 'function') {
                    window.renderStorageTab();
                }
            } else if (category === 'frame-equip') {
                if (typeof window.renderFrameEquip === 'function') {
                    window.renderFrameEquip();
                }
            } else if (category === 'info') {
                if (typeof window.renderInfoTab === 'function') {
                    window.renderInfoTab();
                }
            }
        });
    });

    // 고정 체크박스 이벤트 및 로컬 스토리지 연동
    const pinCheckbox = document.getElementById('pin-checkbox');
    const savedPinnedUser = localStorage.getItem('DRR_SINGLE_PINNED_USER');

    if (pinCheckbox) {
        if (savedPinnedUser) {
            pinCheckbox.checked = true;
        }

        pinCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                const user = nicnameInput.value.trim();
                if (user) {
                    localStorage.setItem('DRR_SINGLE_PINNED_USER', user);
                }
            } else {
                localStorage.removeItem('DRR_SINGLE_PINNED_USER');
            }
        });
    }

    // 배낭 아이템 검색 초기화
    initBagSearch();
    // 기본현황 정렬 시스템 초기화
    initBasicSorting();

    const urlParams = new URLSearchParams(window.location.search);
    const userParam = urlParams.get('nicName');
    const targetUser = userParam || savedPinnedUser || '';
    if (targetUser) {
        nicnameInput.value = targetUser;
        fetchAndRenderLogs(targetUser);
    } else {
        nicnameInput.value = '';
    }
});

// ═══════════════════════════════════════════════════════
//  기본현황 정렬 시스템 (저장순, 모험, 레벨, 투력, 극한)
// ═══════════════════════════════════════════════════════
let currentSortType = 'save';
let currentSortOrder = 'asc'; // 'asc' = 낮은순, 'desc' = 높은순

function renderBasicCards(chars) {
    const colBasic = columns['basic'];
    if (!colBasic) return;
    colBasic.innerHTML = '';

    if (!chars || chars.length === 0) {
        colBasic.innerHTML = '<div class="empty-placeholder">캐릭터가 없습니다</div>';
        return;
    }

    chars.forEach(char => {
        const card = createCharacterCard(char);
        colBasic.appendChild(card);
    });
}

function resetSortState() {
    currentSortType = 'save';
    currentSortOrder = 'asc';
    updateSortButtonsUI();
}

function renderEquipmentCards(chars) {
    const colEquip = columns['equip'];
    if (!colEquip) return;
    colEquip.innerHTML = '';
    if (!chars || chars.length === 0) {
        colEquip.innerHTML = '<div class="empty-placeholder">캐릭터가 없습니다</div>';
        return;
    }
    chars.forEach(char => {
        const card = createEquipmentCard(char);
        colEquip.appendChild(card);
    });
}

function updateSortButtonsUI() {
    const buttons = document.querySelectorAll('#basic-sort-controls .sort-btn, #equip-sort-controls .sort-btn');
    const labelMap = { adv: '모험', level: '레벨', cp: '투력', limit: '극한', speed: '공속' };

    buttons.forEach(btn => {
        const type = btn.dataset.sort;
        const isActive = (type === currentSortType);
        btn.classList.toggle('active', isActive);

        if (type === 'save') {
            btn.textContent = '저장순';
        } else if (type === 'default') {
            btn.textContent = '기본순';
        } else if (type === 'attend') {
            btn.textContent = (isActive && currentSortOrder === 'desc') ? '출석 완료순' : '출석 급한순';
        } else if (labelMap[type]) {
            const orderText = (isActive && currentSortOrder === 'desc') ? '높은순' : '낮은순';
            btn.textContent = `${labelMap[type]} ${orderText}`;
        }
    });
}

function sortBasicCharacters(chars, sortType, sortOrder = 'asc') {
    if (!chars) return [];
    if (sortType === 'save') {
        return [...window.currentUserCharacters];
    }
    if (sortType === 'default') {
        return [...chars].sort((a, b) => (a.slotNum || 0) - (b.slotNum || 0));
    }

    const parseCp = c => typeof c.cp === 'string' ? parseInt(c.cp.replace(/,/g, '')) || 0 : (c.cp || 0);
    const parseLimit = c => (c.limit !== undefined && c.limit !== null) ? parseInt(c.limit) : -1;
    const parseNum = val => parseInt(val) || 0;
    const parseSpeed = c => typeof c.speed === 'string' ? parseFloat(c.speed.replace(/,/g, '')) || 0 : (parseFloat(c.speed) || 0);

    const list = [...chars];
    if (sortType === 'attend') {
        list.sort((a, b) => {
            const aDone = a.isTodaySave ? 1 : 0;
            const bDone = b.isTodaySave ? 1 : 0;
            if (aDone !== bDone) {
                return sortOrder === 'asc' ? aDone - bDone : bDone - aDone;
            }
            const aMissed = parseNum(a.missedDays);
            const bMissed = parseNum(b.missedDays);
            if (aMissed !== bMissed) {
                // asc(급한순): 미출석 일수 큰 순 / desc(완료순): 미출석 일수 작은 순
                return sortOrder === 'asc' ? bMissed - aMissed : aMissed - bMissed;
            }
            return (a.slotNum || 0) - (b.slotNum || 0);
        });
        return list;
    }

    list.sort((a, b) => {
        let valA = 0, valB = 0;
        if (sortType === 'adv') {
            valA = parseNum(a.adventure);
            valB = parseNum(b.adventure);
        } else if (sortType === 'level') {
            valA = parseNum(a.level);
            valB = parseNum(b.level);
        } else if (sortType === 'cp') {
            valA = parseCp(a);
            valB = parseCp(b);
        } else if (sortType === 'limit') {
            valA = parseLimit(a);
            valB = parseLimit(b);
        } else if (sortType === 'speed') {
            valA = parseSpeed(a);
            valB = parseSpeed(b);
        }

        if (valA !== valB) {
            return sortOrder === 'asc' ? valA - valB : valB - valA;
        }
        return a.slotNum - b.slotNum;
    });

    return list;
}

function applyBasicSort(sortType) {
    if (!window.currentUserCharacters || window.currentUserCharacters.length === 0) return;

    if (sortType === currentSortType && sortType !== 'save' && sortType !== 'default') {
        currentSortOrder = (currentSortOrder === 'asc') ? 'desc' : 'asc';
    } else {
        currentSortType = sortType;
        currentSortOrder = 'asc'; // 새 기준 클릭 시 기본은 낮은순/급한순
    }

    updateSortButtonsUI();

    const sorted = sortBasicCharacters(window.currentUserCharacters, currentSortType, currentSortOrder);
    renderBasicCards(sorted);
    renderEquipmentCards(sorted);

    // 모바일 뷰 동기화
    if (typeof renderMobileChars === 'function' && typeof currentMobileCategory !== 'undefined' && currentMobileCategory === 'basic') {
        renderMobileChars(sorted);
    }
}

function initBasicSorting() {
    ['basic-sort-controls', 'equip-sort-controls'].forEach(id => {
        const container = document.getElementById(id);
        if (!container) return;
        container.querySelectorAll('.sort-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const sortType = btn.dataset.sort;
                applyBasicSort(sortType);
            });
        });
    });
}

// ─── Backpack Item Search & Filter ───
function applyBagSearch() {
    const input = document.getElementById('bag-search-input');
    const checkbox = document.getElementById('bag-only-matched-checkbox');
    const clearBtn = document.getElementById('bag-search-clear');
    const countEl = document.getElementById('bag-search-result-count');
    if (!input || !checkbox) return;

    const query = input.value.trim().toLowerCase();
    const onlyMatched = checkbox.checked;

    if (clearBtn) {
        clearBtn.style.display = query ? 'inline-block' : 'none';
    }

    const bagCards = document.querySelectorAll('#col-bag .bag-card');
    if (bagCards.length === 0) {
        if (countEl) countEl.textContent = '';
        return;
    }

    if (!query) {
        // Reset all
        bagCards.forEach(card => {
            card.style.display = '';
            card.querySelectorAll('.bag-section').forEach(sec => sec.style.display = '');
            card.querySelectorAll('.bag-item-row').forEach(row => {
                row.style.display = '';
                row.classList.remove('item-highlight-match');
            });
            card.querySelectorAll('.bag-group-header').forEach(hdr => hdr.style.display = '');
        });
        if (countEl) countEl.textContent = '';
        return;
    }

    let totalMatchItems = 0;
    let totalMatchCards = 0;

    bagCards.forEach(card => {
        let cardMatches = 0;
        const sections = card.querySelectorAll('.bag-section');

        sections.forEach(sec => {
            let sectionMatches = 0;
            const rows = sec.querySelectorAll('.bag-item-row');
            rows.forEach(row => {
                const itemName = (row.dataset.itemName || row.querySelector('.equip-item')?.textContent || '').toLowerCase();
                const isMatch = itemName.includes(query);
                if (isMatch) {
                    sectionMatches++;
                    cardMatches++;
                    totalMatchItems++;
                    row.classList.add('item-highlight-match');
                    row.style.display = '';
                } else {
                    row.classList.remove('item-highlight-match');
                    if (onlyMatched) {
                        row.style.display = 'none';
                    } else {
                        row.style.display = '';
                    }
                }
            });

            if (onlyMatched) {
                sec.style.display = sectionMatches > 0 ? '' : 'none';
            } else {
                sec.style.display = '';
            }
        });

        // Group headers (창고배낭, 후원창고배낭)
        if (onlyMatched) {
            card.querySelectorAll('.bag-group-header').forEach(hdr => {
                let next = hdr.nextElementSibling;
                let hasVisible = false;
                if (next && next.classList.contains('bag-section')) {
                    if (next.style.display !== 'none') hasVisible = true;
                } else if (next && next.querySelectorAll) {
                    next.querySelectorAll('.bag-section').forEach(s => {
                        if (s.style.display !== 'none') hasVisible = true;
                    });
                }
                hdr.style.display = hasVisible ? '' : 'none';
            });
        } else {
            card.querySelectorAll('.bag-group-header').forEach(hdr => hdr.style.display = '');
        }

        if (cardMatches > 0) {
            card.style.display = '';
            totalMatchCards++;
        } else {
            card.style.display = 'none';
        }
    });

    if (countEl) {
        if (totalMatchCards > 0) {
            countEl.textContent = `${totalMatchItems}개 일치 (${totalMatchCards}명 보유)`;
        } else {
            countEl.textContent = '일치하는 아이템 없음';
        }
    }
}

function initBagSearch() {
    const input = document.getElementById('bag-search-input');
    const checkbox = document.getElementById('bag-only-matched-checkbox');
    const clearBtn = document.getElementById('bag-search-clear');

    if (input) {
        input.addEventListener('input', applyBagSearch);
    }
    if (checkbox) {
        checkbox.addEventListener('change', applyBagSearch);
    }
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            input.value = '';
            applyBagSearch();
            input.focus();
        });
    }
}

// ═══════════════════════════════════════════════════════
//  모바일 전용 UI
// ═══════════════════════════════════════════════════════

function isMobile() {
    return window.innerWidth <= 768;
}

// 모바일 배지 HTML
function mobileBadgesHtml(char) {
    let h = '';
    if (char.isCorrupted)   h += '<span class="mb-badge mb-err">오류</span>';
    if (char.isLatestSave)  h += '<span class="mb-badge mb-latest">제일마지막</span>';
    if (char.isTodaySave)   h += '<span class="mb-badge mb-attend">출첵완</span>';
    else if (char.missedDays > 0) {
        const maxDays = 14 + (char.ttType !== undefined ? char.ttType : 2);
        const ratio = char.missedDays / maxDays;
        const cls = ratio >= 0.7 ? 'mb-miss-h' : ratio >= 0.4 ? 'mb-miss-m' : 'mb-miss-l';
        h += `<span class="mb-badge ${cls}">${char.missedDays}d 미접</span>`;
    }
    return h;
}

// 숫자 포맷 (모바일용)
function mbFmt(v) { return formatNumber(parseInt(v) || 0); }
function mbFmtMax(cur, max) {
    const cv = parseInt(cur)||0, mv = parseInt(max)||0;
    return cv >= mv ? mbFmt(mv) : `${mbFmt(cv)}/${mbFmt(mv)}`;
}

// 모바일 기본현황 카드
function createMobileBasicCard(char) {
    const nameClass = char.isTodaySave ? 'mc-name mc-attended' : 'mc-name';
    const awakening = char.awakeningLevel > 0
        ? `<span class="mc-awakening">각성:${char.awakeningLevel}</span>` : '';
    const fusionAwakening = (char.fusionAwakening && char.fusionAwakening.level > 0)
        ? `<span class="mc-awakening mc-fusion-awakening">${char.fusionAwakening.name}:${char.fusionAwakening.level}</span>` : '';

    // 6대 마스터 조건 판정
    const mastery = getMasteryInfo(char);
    const isLvlMaxed = mastery.isLvlMaxed;
    const isAdvMaxed = mastery.isAdvMaxed;
    const isCpMaxed = mastery.isCpMaxed;
    const isStarMaxed = mastery.isStarMaxed;
    const isLimitMaxed = mastery.isLimitMaxed;
    const isOwnStrMaxed = mastery.isOwnStrMaxed;
    const isOwnAgiMaxed = mastery.isOwnAgiMaxed;
    const isOwnIntMaxed = mastery.isOwnIntMaxed;
    const isAllMaxed = mastery.isAllMaxed;

    const limitBlock = (char.limit !== null) ? `
        <div class="mc-section">
            <div class="mc-section-title"><span class="stat-label">극한:</span> <span class="mc-val ${isLimitMaxed ? 'stat-val-maxed' : ''}">${mbFmt(char.limit)}</span> <small style="font-size:0.7rem; color:var(--text-muted); font-weight:normal;">(${mbFmt(char.limitPt)}pt)</small></div>
            <div class="mc-row"><span><span class="stat-label">근력:</span> <b class="mc-val">${mbFmt(char.strength)}</b></span><span><span class="stat-label">근성:</span> <b class="mc-val">${mbFmt(char.grit)}</b></span></div>
            <div class="mc-row"><span><span class="stat-label">탐구:</span> <b class="mc-val">${mbFmt(char.search)}</b></span><span><span class="stat-label">행운:</span> <b class="mc-val">${mbFmt(char.luck)}</b></span></div>
        </div>` : '';

    const mbMasteryClass = isAllMaxed ? "char-card-all-maxed" : (mastery.count >= 1 ? "char-card-mastery-" + mastery.count : "");
    return `<div class="mc-card ${mbMasteryClass}">
        ${getBorderTagHtml(mastery)}
        <div class="mc-header">
            ${typeof getHeroIconHtml === 'function' ? `<span class="char-avatar-clickable" onclick="openPersonalCharPopup(${char.slotNum}, 'equip')" title="클릭 시 장비현황 팝업">${getHeroIconHtml(char.name, char.slotNum, 26)}</span>` : ''}
            <span class="${nameClass}">${char.name}</span>
            <span class="mc-badges">${mobileBadgesHtml(char)}</span>
        </div>
        <div class="mc-row">
            <span class="mc-lv"><span class="stat-label">Lv:</span> <b class="mc-val ${isLvlMaxed ? 'stat-val-maxed' : ''}">${mbFmt(char.level)}</b> <small style="font-size:0.65rem; color:var(--text-muted); font-weight:normal;">(${(MAX_SPEED_MAPPING[char.name] !== undefined ? MAX_SPEED_MAPPING[char.name] : (MAX_SPEED_MAPPING[LINK_NAME_MAPPING[char.slotNum]] !== undefined ? MAX_SPEED_MAPPING[LINK_NAME_MAPPING[char.slotNum]] : '-'))})</small></span>
            <span class="mc-adv"><span class="stat-label">모험:</span> <b class="mc-val ${isAdvMaxed ? 'stat-val-maxed' : ''}">${mbFmt(char.adventure)}</b> <small style="font-size:0.65rem; color:var(--text-muted); font-weight:normal;">(${getAdventureStage(char.adventure)})</small></span>
        </div>
        <div class="mc-cp"><span class="stat-label">투력:</span> <b class="mc-val ${(typeof char.cp === 'string' ? parseInt(char.cp.replace(/,/g, '')) : parseInt(char.cp)) >= 700000 ? 'cp-maxed-completed' : ''}">${mbFmt(char.cp)}</b>${awakening}${fusionAwakening}</div>
        <div class="mc-divider"></div>
        <div class="mc-row"><span><span class="stat-label">공격:</span> <b class="mc-val">${mbFmt(char.attack)}</b></span><span><span class="stat-label">방어:</span> <b class="mc-val">${mbFmt(char.defense)}</b></span></div>
        <div class="mc-row"><span><span class="stat-label">기:</span> <b class="mc-val">${mbFmt(char.ki)}</b></span><span><span class="stat-label">체력:</span> <b class="mc-val">${mbFmt(char.hp)}</b></span></div>
        <div class="mc-row"><span><span class="stat-label">공속:</span> <b class="mc-val">${mbFmt(char.speed)}</b></span><span><span class="stat-label">불굴:</span> <b class="mc-val">${mbFmt(char.fortitude)}</b></span></div>
        ${limitBlock}
        <div class="mc-divider"></div>
        <div class="mc-sublabel">내 스텟</div>
        <div class="mc-row ${char.str >= char.maxOwnStat && char.agi >= char.maxOwnStat && char.intVal >= char.maxOwnStat ? 'mc-maxed-completed' : ''}">
            <span class="mc-str"><span class="stat-label">힘:</span> <b class="mc-val ${char.str >= char.maxOwnStat ? 'stat-val-maxed' : ''}">${mbFmtMax(char.str, char.maxOwnStat)}</b></span>
            <span class="mc-agi"><span class="stat-label">민:</span> <b class="mc-val ${char.agi >= char.maxOwnStat ? 'stat-val-maxed' : ''}">${mbFmtMax(char.agi, char.maxOwnStat)}</b></span>
            <span class="mc-int"><span class="stat-label">지:</span> <b class="mc-val ${char.intVal >= char.maxOwnStat ? 'stat-val-maxed' : ''}">${mbFmtMax(char.intVal, char.maxOwnStat)}</b></span>
        </div>
        <div class="mc-sublabel">친구 스텟</div>
        <div class="mc-row ${char.friendStr >= char.maxFriendStat && char.friendAgi >= char.maxFriendStat && char.friendInt >= char.maxFriendStat ? 'mc-maxed-completed' : ''}">
            <span class="mc-str"><span class="stat-label">힘:</span> <b class="mc-val ${char.friendStr >= char.maxFriendStat ? 'stat-val-maxed' : ''}">${mbFmtMax(char.friendStr, char.maxFriendStat)}</b></span>
            <span class="mc-agi"><span class="stat-label">민:</span> <b class="mc-val ${char.friendAgi >= char.maxFriendStat ? 'stat-val-maxed' : ''}">${mbFmtMax(char.friendAgi, char.maxFriendStat)}</b></span>
            <span class="mc-int"><span class="stat-label">지:</span> <b class="mc-val ${char.friendInt >= char.maxFriendStat ? 'stat-val-maxed' : ''}">${mbFmtMax(char.friendInt, char.maxFriendStat)}</b></span>
        </div>
        <div class="mc-row"><span title="정예장비 도감 Lv: ${char.eliteDogam || 0}"><span class="stat-label">도감:</span> <b class="mc-dogam mc-val">${char.eliteDogam > 0 ? mbFmt(char.eliteDogam) : '-'}</b></span><span><span class="stat-label">금화:</span> <b class="mc-gold mc-val">${mbFmt(char.gold)}</b></span></div>
        <div class="mc-row"><span><span class="stat-label">자동선두:</span> <b class="mc-autosundu mc-val">${mbFmt(char.doGam)}</b></span><span><span class="stat-label">금괴:</span> <b class="mc-goldbar mc-val">${mbFmt(char.goldBars)}</b></span></div>
        <div class="mc-row"><span><span class="stat-label">블다:</span> <b class="mc-bd mc-val">${mbFmt(char.blueDiamonds)}</b></span></div>
        <div class="mc-divider"></div>
        <div class="mc-row"><span><span class="stat-label">서포터:</span> <b class="mc-val val-supporter">${char.supporterName || '-'}</b></span></div>
        <div class="mc-row"><span><span class="stat-label">피규어:</span> <b class="mc-val val-figure">${char.figureName || '-'}</b></span></div>
        <div class="mc-row"><span><span class="stat-label">배낭:</span> <b class="mc-val val-bagname">${char.bagName || '-'}</b></span></div>
    </div>`;
}

// 모바일 장비현황 카드
function createMobileEquipCard(char) {
    const mastery = getMasteryInfo(char);
    function itemHtml(id) {
        const item = ITEM_MAPPING[id] || { name: `아이템 ${id}`, color: 'standard' };
        return `<span class="mc-item mc-item-${item.color} equip-item-clickable" onclick="showItemModal(${id})">${item.name}</span>`;
    }
    const nameClass = char.isTodaySave ? 'mc-name mc-attended' : 'mc-name';
    const myItems = char.myItems.length > 0
        ? char.myItems.map(itemHtml).join('')
        : '<span class="mc-noitem">없음</span>';
    const friendItems = char.friendItems.length > 0
        ? char.friendItems.map(itemHtml).join('')
        : '<span class="mc-noitem">없음</span>';

    const mbMasteryClass = mastery.isAllMaxed ? "char-card-all-maxed" : (mastery.count >= 1 ? "char-card-mastery-" + mastery.count : "");
    return `<div class="mc-card ${mbMasteryClass}">
        ${getBorderTagHtml(mastery)}
        <div class="mc-header">
            ${typeof getHeroIconHtml === 'function' ? `<span class="char-avatar-clickable" onclick="openPersonalCharPopup(${char.slotNum}, 'basic')" title="클릭 시 기본현황 팝업">${getHeroIconHtml(char.name, char.slotNum, 26)}</span>` : ''}
            <span class="${nameClass}">${char.name}</span>
            <span class="mc-badges">${mobileBadgesHtml(char)}</span>
        </div>
        <div class="mc-items">${myItems}</div>
        <div class="mc-friend-div friend-name-text">— ${char.friendName} —</div>
        <div class="mc-items">${friendItems}</div>
    </div>`;
}

// 모바일 배낭현황 카드
function createMobileBagCard(char) {
    function renderSectionHtml(title, items, icon) {
        let itemsHtml = '';
        if (items && items.length > 0) {
            itemsHtml = items.map(itemInfo => {
                const item = ITEM_MAPPING[itemInfo.id] || { name: `아이템 ${itemInfo.id}`, color: 'standard' };
                return `<div class="mc-item-row" style="display:flex; justify-content:space-between; align-items:center; width:100%; margin:3px 0; border-bottom: 1px solid rgba(255,255,255,0.03); padding-bottom:3px;">
                    <span class="mc-item mc-item-${item.color} equip-item-clickable" onclick="showItemModal(${itemInfo.id})">${item.name}</span>
                    <span style="font-size:0.8rem; font-weight:700; color:${itemInfo.count > 0 ? 'var(--gold)' : 'var(--text-muted)'}; margin-left: 10px;">${itemInfo.count > 0 ? itemInfo.count + '개' : '소지'}</span>
                </div>`;
            }).join('');
        } else {
            itemsHtml = `<span style="font-size:0.72rem; color:var(--text-muted); font-style:italic; padding-left:4px;">비어있음</span>`;
        }

        return `
            <div class="mc-bag-section" style="margin-top:8px; border-top: 1px solid rgba(255,255,255,0.06); padding-top:6px; width: 100%;">
                <div style="font-size:0.75rem; font-weight:bold; color:var(--cyan); margin-bottom:4px;">${icon} ${title}</div>
                <div style="display:flex; flex-direction:column; gap:4px; width: 100%;">${itemsHtml}</div>
            </div>
        `;
    }

    const nameClass = char.isTodaySave ? 'mc-name mc-attended' : 'mc-name';

    // 창고배낭1~4 HTML (아이템이 있는 가방만)
    let warehouseBagsHtml = '';
    const activeWarehouseBags = (char.warehouseBags || []).map((bagItems, idx) => ({
        idx: idx + 1,
        items: bagItems
    })).filter(b => b.items.length > 0);

    if (activeWarehouseBags.length > 0) {
        warehouseBagsHtml = `<div style="font-size:0.75rem;font-weight:bold;color:var(--gold);margin-top:10px;border-top:1px solid rgba(255,255,255,0.08);padding-top:6px;margin-bottom:4px;width:100%;">📦 창고배낭</div>`;
        activeWarehouseBags.forEach(bag => {
            warehouseBagsHtml += renderSectionHtml(`창고배낭${bag.idx}`, bag.items, '📦');
        });
    }

    // 후원창고배낭1~4 HTML (아이템이 있는 가방만)
    let sponsorWarehouseBagsHtml = '';
    const activeSponsorBags = (char.sponsorWarehouseBags || []).map((bagItems, idx) => ({
        idx: idx + 1,
        items: bagItems
    })).filter(b => b.items.length > 0);

    if (activeSponsorBags.length > 0) {
        sponsorWarehouseBagsHtml = `<div style="font-size:0.75rem;font-weight:bold;color:var(--cyan);margin-top:10px;border-top:1px solid rgba(255,255,255,0.08);padding-top:6px;margin-bottom:4px;width:100%;">🎁 후원창고배낭</div>`;
        activeSponsorBags.forEach(bag => {
            sponsorWarehouseBagsHtml += renderSectionHtml(`후원창고배낭${bag.idx}`, bag.items, '🎁');
        });
    }

    const mastery = getMasteryInfo(char);
    const mbMasteryClass = mastery.isAllMaxed ? "char-card-all-maxed" : (mastery.count >= 1 ? "char-card-mastery-" + mastery.count : "");
    return `<div class="mc-card ${mbMasteryClass}" style="display:flex; flex-direction:column; align-items:flex-start; width:100%; box-sizing:border-box;">
        ${getBorderTagHtml(mastery)}
        <div class="mc-header" style="width: 100%;">
            ${typeof getHeroIconHtml === 'function' ? `<span class="char-avatar-clickable" onclick="openPersonalCharPopup(${char.slotNum}, 'basic')" title="클릭 시 기본현황 팝업">${getHeroIconHtml(char.name, char.slotNum, 26)}</span>` : ''}
            <span class="${nameClass}">${char.name}</span>
            <span class="mc-badges">${mobileBadgesHtml(char)}</span>
        </div>
        ${renderSectionHtml('배낭 아이템', char.backpackItems, '🎒')}
        ${warehouseBagsHtml}
        ${sponsorWarehouseBagsHtml}
    </div>`;
}

// 모바일 뷰 렌더링 메인
function renderMobileView(chars, data) {
    const mobileView = document.getElementById('mobile-view');
    const mobileChars = document.getElementById('mobile-chars');
    if (!mobileView || !mobileChars) return;

    // 모바일 탭 상태
    let currentMobileTab = 'basic';

    function renderMobileCards() {
        // innerHTML 덮어쓰기 이후 항상 최신 DOM 참조 사용
        const el = mobileView.querySelector('#mobile-chars');
        if (!el) return;
        el.innerHTML = '';

        chars.forEach(char => {
            const html = currentMobileTab === 'basic'
                ? createMobileBasicCard(char)
                : currentMobileTab === 'equip'
                ? createMobileEquipCard(char)
                : createMobileBagCard(char);
            el.insertAdjacentHTML('beforeend', html);
        });
    }

    // 헤더 요약
    const nicName = data['NICNAME'] || nicnameInput.value || '';
    const totalBD = parseInt(data['BD_POINT'] || data['BDPOINT'] || 0);
    const spPoint = parseInt(data['SP_POINT'] || 0);
    const latestDate = data._latest_date || '';

    mobileView.innerHTML = `
        <div class="mv-header">
            <div class="mv-nick">${nicName}</div>
            <div class="mv-summary">
                <span>💎 <b class="mc-bd">${mbFmt(totalBD)}</b></span>
                <span>✨ SP <b class="mc-gold">${mbFmt(spPoint)}</b></span>
            </div>
            <div class="mv-tabs">
                <button class="mv-tab active" data-tab="basic">📊 기본</button>
                <button class="mv-tab" data-tab="equip">⚔️ 장비</button>
                <button class="mv-tab" data-tab="bag">🎒 배낭</button>
            </div>
        </div>
        <div id="mobile-chars" class="mobile-chars-grid"></div>`;

    // 탭 이벤트
    mobileView.querySelectorAll('.mv-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            mobileView.querySelectorAll('.mv-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMobileTab = btn.dataset.tab;
            renderMobileCards();
        });
    });

    // 초기 카드 렌더 (renderMobileCards로 통합)
    renderMobileCards();

    mobileView.classList.remove('hidden');
}

// 모바일 여부에 따라 PC / 모바일 뷰 전환
function applyResponsiveLayout(chars, data) {
    const dashboardGrid = document.querySelector('.dashboard-grid');
    const categoryTabs = document.querySelector('.category-tabs');
    const mobileView = document.getElementById('mobile-view');

    // 모바일/PC 모두 통합 반응형 대시보드 및 카테고리 탭 사용
    if (mobileView) mobileView.classList.add('hidden');
    if (dashboardGrid) dashboardGrid.style.display = '';
    if (categoryTabs) categoryTabs.style.display = '';
}

// ─── Modal Control (Item Map Lookup) ───
function showItemModal(id) {
    const modal = document.getElementById('item-modal');
    const titleEl = document.getElementById('modal-item-title');
    const bodyEl = document.getElementById('modal-item-body');
    if (!modal || !bodyEl) return;

    const item = ITEM_MAPPING[id];
    if (item) {
        titleEl.textContent = `아이템 정보: ${item.name}`;
        
        let gradeText = '일반';
        let gradeColorStyle = 'color: var(--text-main)';
        if (item.color === 'green') { gradeText = '레어'; gradeColorStyle = 'color: var(--green); font-weight: 700;'; }
        else if (item.color === 'blue') { gradeText = '매직'; gradeColorStyle = 'color: #60b4ff; font-weight: 700;'; }
        else if (item.color === 'purple') { gradeText = '유물'; gradeColorStyle = 'color: var(--purple); font-weight: 700;'; }
        else if (item.color === 'cyan') { gradeText = '에픽'; gradeColorStyle = 'color: var(--cyan); font-weight: 700;'; }
        else if (item.color === 'red') { gradeText = '신화'; gradeColorStyle = 'color: #ff6680; font-weight: 700;'; }
        else if (item.color === 'rainbow') { gradeText = '레인보우'; gradeColorStyle = 'background: linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet); -webkit-background-clip: text; color: transparent; font-weight: 900;'; }

        bodyEl.innerHTML = `
            <table>
                <tr>
                    <th>항목</th>
                    <th>정보</th>
                </tr>
                <tr>
                    <td>아이템 코드</td>
                    <td><strong style="color: var(--cyan);">${id}</strong></td>
                </tr>
                <tr>
                    <td>아이템 이름</td>
                    <td><strong>${item.name}</strong></td>
                </tr>
                <tr>
                    <td>아이템 등급</td>
                    <td><span style="${gradeColorStyle}">${gradeText}</span></td>
                </tr>
            </table>
        `;
    } else {
        titleEl.textContent = '아이템 정보';
        bodyEl.innerHTML = `
            <table>
                <tr>
                    <th>항목</th>
                    <th>정보</th>
                </tr>
                <tr>
                    <td>아이템 코드</td>
                    <td><strong style="color: var(--cyan);">${id}</strong></td>
                </tr>
                <tr>
                    <td>아이템 이름</td>
                    <td><span style="color: var(--text-muted);">미등록 아이템</span></td>
                </tr>
            </table>
        `;
    }
    
    modal.classList.add('active');
}

function closeItemModal() {
    const modal = document.getElementById('item-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}


// ═══════════════════════════════════════════════════════
//  개인조회 캐릭터 카드 팝업 (기본현황 ↔ 장비현황 상호 전환)
// ═══════════════════════════════════════════════════════
let currentPersonalPopupSlotNum = null;
let currentPersonalPopupTab = 'basic';

function openPersonalCharPopup(slotNum, targetTab = 'basic') {
    currentPersonalPopupSlotNum = slotNum;
    currentPersonalPopupTab = targetTab;
    const char = window.currentUserCharacters?.find(c => c.slotNum === slotNum);
    if (!char) {
        console.warn('Character not found for popup:', slotNum);
        return;
    }

    renderPersonalCharPopupContent(char, targetTab);
    const modal = document.getElementById('char-popup-modal');
    if (modal) modal.classList.add('active');
}

function switchPersonalPopupTab(tab) {
    currentPersonalPopupTab = tab;
    if (currentPersonalPopupSlotNum === null) return;
    const char = window.currentUserCharacters?.find(c => c.slotNum === currentPersonalPopupSlotNum);
    if (!char) return;
    renderPersonalCharPopupContent(char, tab);
}

function renderPersonalCharPopupContent(char, tab) {
    const titleEl = document.getElementById('char-popup-modal-title');
    const bodyEl = document.getElementById('char-popup-modal-body');
    const btnBasic = document.getElementById('char-popup-tab-basic');
    const btnEquip = document.getElementById('char-popup-tab-equip');

    if (btnBasic && btnEquip) {
        btnBasic.classList.toggle('active', tab === 'basic');
        btnEquip.classList.toggle('active', tab === 'equip');
    }

    if (!bodyEl) return;
    bodyEl.innerHTML = '';

    if (tab === 'equip') {
        if (titleEl) titleEl.innerHTML = `<span style="color:var(--cyan);font-weight:bold;">⚔️ ${char.name}</span> <span style="font-size:0.85rem;color:var(--text-muted);font-weight:normal;">(장비현황)</span>`;
        const card = createEquipmentCard(char);
        bodyEl.appendChild(card);
    } else {
        if (titleEl) titleEl.innerHTML = `<span style="color:var(--cyan);font-weight:bold;">📊 ${char.name}</span> <span style="font-size:0.85rem;color:var(--text-muted);font-weight:normal;">(기본현황)</span>`;
        const card = createCharacterCard(char);
        bodyEl.appendChild(card);
    }
}

function closePersonalCharPopup() {
    const modal = document.getElementById('char-popup-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

window.openPersonalCharPopup = openPersonalCharPopup;
window.switchPersonalPopupTab = switchPersonalPopupTab;
window.closePersonalCharPopup = closePersonalCharPopup;
// ESC 키로 모달 닫기 지원 (아이템 모달 우선 닫고, 그 다음 캐릭터 모달 닫기)
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const itemModal = document.getElementById('item-modal');
        if (itemModal && itemModal.classList.contains('active')) {
            closeItemModal();
        } else {
            closePersonalCharPopup();
        }
    }
});


// ═══════════════════════════════════════════════════════════════
//  📅 출석체크 탭 (계정 월간 달력 + 누적 보상 + 캐릭터별 출석 관리)
// ═══════════════════════════════════════════════════════════════
let currentAttendanceFilter = 'all';
let latestAttendanceModel = null;

function parseYyyymmddToUtcMs(yyyymmdd) {
    const n = parseInt(yyyymmdd) || 0;
    if (n < 19000101) return 0;
    const y = Math.floor(n / 10000);
    const m = Math.floor((n % 10000) / 100);
    const d = n % 100;
    return Date.UTC(y, m - 1, d);
}

function formatYyyymmddDot(yyyymmdd) {
    const n = parseInt(yyyymmdd) || 0;
    if (n < 19000101) return '-';
    const y = Math.floor(n / 10000);
    const m = String(Math.floor((n % 10000) / 100)).padStart(2, '0');
    const d = String(n % 100).padStart(2, '0');
    return `${y}.${m}.${d}`;
}

function formatYyyymmddShort(yyyymmdd) {
    const n = parseInt(yyyymmdd) || 0;
    if (n < 19000101) return '기록 없음';
    const m = Math.floor((n % 10000) / 100);
    const d = n % 100;
    return `${m}/${d}`;
}

function parsePendingAttendanceMap(data) {
    const map = {};
    if (!data || typeof data !== 'object') return map;

    // 1. 배열형 키 지원 (ATT_PEND 또는 ATT_STORED)
    const arrRaw = data['ATT_PEND'] || data['ATT_STORED'] || '';
    if (arrRaw) {
        const arr = decodeBase64ToArray(arrRaw);
        arr.forEach((v, idx) => {
            const num = parseInt(v) || 0;
            if (num > 0) map[idx + 1] = num;
        });
    }

    // 2. 슬롯별 키 지원 (DBAP_1, ATT_PEND_1, ATT_STORED_1 등 — v22 실제 키는 DBAP_{slot})
    for (const key in data) {
        const m = key.match(/^(?:DBAP|ATT_(?:PEND|STORED))_(\d+)$/i);
        if (m) {
            const slot = parseInt(m[1]);
            const num = parseInt(data[key]) || 0;
            if (num > 0) map[slot] = num;
        }
    }
    return map;
}

function parseAttendanceData(data, chars, totalLinkPoints) {
    // 한국 시간(KST) 기준 오늘 날짜
    const nowKST = new Date(Date.now() + 9 * 3600 * 1000);
    const Y = nowKST.getUTCFullYear();
    const M = nowKST.getUTCMonth() + 1;
    const T = nowKST.getUTCDate();
    const todayYYYYMM = Y * 100 + M;
    const todayYYYYMMDD = Y * 10000 + M * 100 + T;
    const todayUtcMs = Date.UTC(Y, M - 1, T);

    const daysInMonth = new Date(Date.UTC(Y, M, 0)).getUTCDate();
    const firstDow = new Date(Date.UTC(Y, M - 1, 1)).getUTCDay(); // 0=일 ~ 6=토

    const attMon = parseInt(data['ATT_MON'] || 0) || 0;
    const isCurrentMonth = (attMon === todayYYYYMM);
    const rawBits = parseInt(data['ATT_BITS'] || 0) || 0;
    const activeBits = isCurrentMonth ? rawBits : 0;

    const attendedDays = {};
    let monthCount = 0;
    for (let d = 1; d <= daysInMonth; d++) {
        const attended = Math.floor(activeBits / Math.pow(2, d - 1)) % 2 === 1;
        attendedDays[d] = attended;
        if (attended) monthCount++;
    }

    // 누적 보상 (7 / 14 / 21 / 28일)
    const rawRew = parseInt(data['ATT_REW'] || 0) || 0;
    const activeRew = isCurrentMonth ? rawRew : 0;
    const milestones = [
        { tier: 1, days: 7, reward: '장비 1개' },
        { tier: 2, days: 14, reward: '장비 1개' },
        { tier: 3, days: 21, reward: '장비 1개' },
        { tier: 4, days: 28, reward: '보스급 장비' }
    ].map(ms => {
        const claimed = Math.floor(activeRew / Math.pow(2, ms.tier)) % 2 === 1;
        const claimable = !claimed && monthCount >= ms.days;
        return {
            ...ms,
            claimed,
            claimable,
            status: claimed ? 'claimed' : (claimable ? 'claimable' : 'locked')
        };
    });
    const claimedCount = milestones.filter(m => m.claimed).length;

    // 연속 출석 (KST 기준 마지막 출석과 2일 이상 차이나면 0으로 보정)
    const attLast = parseInt(data['ATT_LAST'] || 0) || 0;
    const rawStreak = parseInt(data['ATT_STREAK'] || 0) || 0;
    const lastUtcMs = parseYyyymmddToUtcMs(attLast);
    const diffFromLast = lastUtcMs ? Math.round((todayUtcMs - lastUtcMs) / 86400000) : 999;
    const effectiveStreak = diffFromLast <= 1 ? rawStreak : 0;

    // 계정 미출석 최대치 (기본 14일 + 계급 TT_TYPE1)
    const ttType = (data['TT_TYPE1'] !== undefined && data['TT_TYPE1'] !== '')
        ? (parseInt(data['TT_TYPE1']) || 0)
        : 2;
    const maxDays = 14 + ttType;
    const isAutoAttend = (totalLinkPoints || 0) >= 500000000;

    // v22 보관 출석 매핑
    const pendingMap = parsePendingAttendanceMap(data);

    // 캐릭터별 출석 상태 계산
    let totalPending = 0;
    let pendingCharCount = 0;
    const rows = (chars || []).filter(c => !c.isCorrupted).map(c => {
        const last = parseInt(c.saveDate) || 0;
        const pend = pendingMap[c.slotNum] || 0;
        if (pend > 0) {
            totalPending += pend;
            pendingCharCount++;
        }

        let days = 0;
        let state = 'normal'; // 'done' | 'full' | 'normal' | 'norecord'
        if (last >= todayYYYYMMDD) {
            days = 0;
            state = 'done';
        } else if (last > 0) {
            const cLastMs = parseYyyymmddToUtcMs(last);
            const rawDiff = Math.round((todayUtcMs - cLastMs) / 86400000);
            days = Math.max(1, Math.min(rawDiff, maxDays));
            state = days >= maxDays ? 'full' : 'normal';
        } else {
            days = 1;
            state = 'norecord';
        }
        const rem = Math.max(0, maxDays - days);
        const pct = Math.min(100, Math.round((days / maxDays) * 100));

        return {
            char: c,
            last,
            days,
            rem,
            pct,
            state,
            pend
        };
    });

    // 긴급도 우선 정렬: 미출석 먼저 -> 남은 일수 적은 순(최대치 도달 최상단) -> 레벨 높은 순
    rows.sort((a, b) => {
        const aDone = a.state === 'done' ? 1 : 0;
        const bDone = b.state === 'done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        if (a.rem !== b.rem) return a.rem - b.rem;
        return (parseInt(b.char.level) || 0) - (parseInt(a.char.level) || 0);
    });

    const counts = {
        all: rows.length,
        full: rows.filter(r => r.state === 'full').length,
        pending_att: rows.filter(r => r.state === 'normal' || r.state === 'norecord').length,
        stored: rows.filter(r => r.pend > 0).length,
        done: rows.filter(r => r.state === 'done').length
    };

    return {
        Y, M, T,
        daysInMonth,
        firstDow,
        isCurrentMonth,
        attendedDays,
        monthCount,
        milestones,
        claimedCount,
        attLast,
        rawStreak,
        effectiveStreak,
        ttType,
        maxDays,
        isAutoAttend,
        totalPending,
        pendingCharCount,
        rows,
        counts
    };
}

function buildAttendanceCharRowsHtml(model, filterKey) {
    const filtered = model.rows.filter(r => {
        if (filterKey === 'full') return r.state === 'full';
        if (filterKey === 'pending_att') return r.state === 'normal' || r.state === 'norecord';
        if (filterKey === 'stored') return r.pend > 0;
        if (filterKey === 'done') return r.state === 'done';
        return true;
    });

    if (filtered.length === 0) {
        return `<div class="att-empty-msg">해당 조건에 맞는 캐릭터가 없습니다.</div>`;
    }

    return filtered.map(r => {
        const c = r.char;
        const avatarHtml = typeof getHeroIconHtml === 'function'
            ? getHeroIconHtml(c.name, c.slotNum, 40)
            : `<span class="att-avatar-fallback">${(c.name || '?').slice(0, 1)}</span>`;

        const storedBadge = r.pend > 0
            ? `<span class="att-stored-pill ${r.pend >= model.maxDays ? 'is-max' : ''}">📦 보관 ${r.pend}회${r.pend >= model.maxDays ? '·최대' : ''}</span>`
            : '';
        const towerBadge = (c.towerBest && c.towerBest > 0)
            ? `<span class="att-tower-pill">🗼 ${formatNumber(c.towerBest)}층</span>`
            : '';
        const pillsHtml = (storedBadge || towerBadge) ? `<div class="att-char-pills">${storedBadge}${towerBadge}</div>` : '';

        let statusHtml = '';
        let barClass = '';
        if (r.state === 'full') {
            barClass = 'bar-full';
            statusHtml = `
                <div class="att-status-main is-full">최대치 도달</div>
                <div class="att-status-sub">${model.maxDays}일 쌓임 · 출석 권장</div>
            `;
        } else if (r.state === 'done') {
            barClass = 'bar-done';
            statusHtml = `
                <div class="att-status-main is-done">오늘 출석함</div>
                <div class="att-status-sub">내일부터 다시 누적</div>
            `;
        } else if (r.state === 'norecord') {
            barClass = 'bar-normal';
            statusHtml = `
                <div class="att-status-main is-norecord">기록 없음</div>
                <div class="att-status-sub">첫 출석 1일</div>
            `;
        } else {
            barClass = r.pct >= 75 ? 'bar-warn' : 'bar-normal';
            statusHtml = `
                <div class="att-status-main is-normal">${r.rem}일 남음</div>
                <div class="att-status-sub">${r.days}일 쌓임 / 최대 ${model.maxDays}일</div>
            `;
        }

        const cardClick = `onclick="openPersonalCharPopup(${c.slotNum}, 'basic')" title="클릭 시 ${c.name} 상세 정보 팝업"`;
        return `
            <div class="att-char-row state-${r.state}" ${cardClick}>
                <div class="att-char-head">
                    <div class="att-char-avatar">${avatarHtml}</div>
                    <div class="att-char-ident">
                        <div class="att-char-name">${c.name}</div>
                        <div class="att-char-meta">Lv.${formatNumber(c.level)} · ${formatYyyymmddShort(r.last)}</div>
                    </div>
                </div>
                <div class="att-char-bar-wrap">
                    <div class="att-char-bar-fill ${barClass}" style="width: ${r.state === 'done' ? 0 : r.pct}%"></div>
                </div>
                <div class="att-char-status">
                    ${statusHtml}
                </div>
                ${pillsHtml}
            </div>
        `;
    }).join('');
}

function setAttendanceFilter(filterKey) {
    currentAttendanceFilter = filterKey;
    const container = columns['attendance'];
    if (!container || !latestAttendanceModel) return;

    container.querySelectorAll('.att-filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filterKey);
    });
    const grid = container.querySelector('#att-char-grid');
    if (grid) {
        grid.innerHTML = buildAttendanceCharRowsHtml(latestAttendanceModel, filterKey);
    }
}
window.setAttendanceFilter = setAttendanceFilter;

function renderAttendanceTab(data, chars, totalLinkPoints) {
    const container = columns['attendance'];
    if (!container) return;

    const model = parseAttendanceData(data, chars, totalLinkPoints);
    latestAttendanceModel = model;
    currentAttendanceFilter = 'all';

    // 1. 달력 셀 생성
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekdayHeaderHtml = weekdays.map((w, idx) => {
        const cls = idx === 0 ? 'sun' : (idx === 6 ? 'sat' : '');
        return `<div class="att-cal-dow ${cls}">${w}</div>`;
    }).join('');

    let cellsHtml = '';
    for (let i = 0; i < model.firstDow; i++) {
        cellsHtml += `<div class="att-cal-cell is-empty"></div>`;
    }
    for (let d = 1; d <= model.daysInMonth; d++) {
        const dow = (model.firstDow + d - 1) % 7;
        const dowCls = dow === 0 ? 'sun' : (dow === 6 ? 'sat' : '');
        const attended = model.attendedDays[d];
        const isToday = (d === model.T);
        const isPast = (d < model.T);
        const isFuture = (d > model.T);

        let stateCls = '';
        let markerHtml = '';
        if (attended) {
            stateCls = 'is-attended';
            markerHtml = `<span class="att-cal-star" title="${model.M}월 ${d}일 출석 완료">★</span>`;
        } else if (isToday) {
            stateCls = 'is-today-pending';
            markerHtml = `<span class="att-cal-today-lbl">오늘</span>`;
        } else if (isPast) {
            stateCls = 'is-missed';
            markerHtml = `<span class="att-cal-miss-lbl">-</span>`;
        } else if (isFuture) {
            stateCls = 'is-future';
            markerHtml = '';
        }

        const todayRingCls = isToday ? 'is-today' : '';
        cellsHtml += `
            <div class="att-cal-cell ${dowCls} ${stateCls} ${todayRingCls}">
                <span class="att-cal-day">${d}</span>
                <div class="att-cal-mark">${markerHtml}</div>
            </div>
        `;
    }

    // 2. 누적 보상 마일스톤 생성
    const rewardPct = Math.min(100, Math.round((Math.min(model.monthCount, 28) / 28) * 100));
    const milestonesHtml = model.milestones.map(ms => {
        let statusLbl = ms.reward;
        if (ms.claimed) statusLbl = '✔ 수령 완료';
        else if (ms.claimable) statusLbl = '🎁 받기 가능';
        return `
            <div class="att-ms-card status-${ms.status}">
                <div class="att-ms-days">${ms.days}일</div>
                <div class="att-ms-label">${statusLbl}</div>
            </div>
        `;
    }).join('');

    // 3. 연속 출석 툴팁 (자동 리셋 안내)
    const streakSub = (model.effectiveStreak === 0 && model.rawStreak > 0)
        ? `<span class="att-tile-sub">직전 기록 ${model.rawStreak}일 (미접속 초기화)</span>`
        : `<span class="att-tile-sub">한국 시간(KST) 기준</span>`;

    const autoAttendBanner = model.isAutoAttend
        ? `<div class="att-auto-pill">⚡ 총 링크 5억 이상 — 캐릭터 접속 시 자동 출석 적용</div>`
        : '';

    const monthEmptyNote = !model.isCurrentMonth
        ? '이번 달 출석 기록이 아직 없습니다. '
        : '';

    const gradeName = (typeof TT_GRADE_MAPPING !== 'undefined' && TT_GRADE_MAPPING[model.ttType])
        ? TT_GRADE_MAPPING[model.ttType]
        : `계급 ${model.ttType}`;

    container.innerHTML = `
        <div class="att-dashboard">
            <!-- 상단: 달력 + 요약/누적보상 -->
            <div class="att-top-grid">
                <!-- 좌측: 우리 스타일 네온 월간 출석 달력 -->
                <div class="att-panel att-calendar-card">
                    <div class="att-panel-head">
                        <div class="att-cal-title">
                            <span class="att-cal-ym">${model.Y}년 ${model.M}월</span>
                            <span class="att-cal-badge">출석 ${model.monthCount}일</span>
                        </div>
                        <div class="att-cal-legend">
                            <span class="leg-item"><i class="leg-dot attended"></i>출석</span>
                            <span class="leg-item"><i class="leg-dot today"></i>오늘</span>
                            <span class="leg-item"><i class="leg-dot missed"></i>미출석</span>
                        </div>
                    </div>
                    <div class="att-cal-grid">
                        ${weekdayHeaderHtml}
                        ${cellsHtml}
                    </div>
                    <div class="att-cal-caption">${monthEmptyNote}마지막 저장 기준이며, 달력은 한국 시간(KST) 오늘 날짜를 사용합니다.</div>
                </div>

                <!-- 우측: 출석 현황 요약 + 누적 보상 -->
                <div class="att-panel att-summary-panel">
                    <div class="att-panel-head">
                        <span class="att-panel-title">📊 계정 출석 요약</span>
                        <span class="att-cap-badge" title="기본 14일 + ${gradeName}(+${model.ttType}일)">미출석 상한 ${model.maxDays}일</span>
                    </div>

                    <div class="att-kpi-grid">
                        <div class="att-kpi-tile">
                            <span class="att-tile-label">🔥 연속 출석</span>
                            <span class="att-tile-val val-gold">${model.effectiveStreak}일</span>
                            ${streakSub}
                        </div>
                        <div class="att-kpi-tile">
                            <span class="att-tile-label">📆 이번 달 출석</span>
                            <span class="att-tile-val val-cyan">${model.monthCount}일</span>
                            <span class="att-tile-sub">${model.Y}년 ${model.M}월 기준</span>
                        </div>
                        <div class="att-kpi-tile">
                            <span class="att-tile-label">🕒 마지막 출석</span>
                            <span class="att-tile-val val-white">${formatYyyymmddDot(model.attLast)}</span>
                            <span class="att-tile-sub">계정 최근 출석일</span>
                        </div>
                        <div class="att-kpi-tile">
                            <span class="att-tile-label">🎁 누적 보상</span>
                            <span class="att-tile-val val-green">${model.claimedCount} / 4</span>
                            <span class="att-tile-sub">7 · 14 · 21 · 28일</span>
                        </div>
                    </div>

                    <div class="att-reward-box">
                        <div class="att-reward-head">
                            <span>🏆 누적 출석 보상</span>
                            <span class="att-reward-prog-text">${Math.min(model.monthCount, 28)} / 28일 (${rewardPct}%)</span>
                        </div>
                        <div class="att-reward-bar">
                            <div class="att-reward-bar-fill" style="width: ${rewardPct}%"></div>
                        </div>
                        <div class="att-ms-grid">
                            ${milestonesHtml}
                        </div>
                    </div>

                    ${autoAttendBanner}
                    <div class="att-ingame-note">※ 출석하기 및 누적 보상 수령은 인게임에서 진행됩니다.</div>
                </div>
            </div>

            <!-- 중단: v22 보관된 출석 배너 -->
            <div class="att-pending-banner">
                <div class="att-pend-left">
                    <span class="att-pend-icon">📦</span>
                    <div>
                        <div class="att-pend-label">보관된 출석</div>
                        <div class="att-pend-total">${model.totalPending}회</div>
                    </div>
                </div>
                <div class="att-pend-desc">
                    「모든 캐릭터 출석」 기능으로 쌓인 출석입니다. 해당 캐릭터로 접속하면 누적 횟수만큼 드래곤볼 성구 · 출석 이벤트 보상을 한 번에 수령합니다.
                    <span class="att-pend-cap">(캐릭터별 최대 ${model.maxDays}회)</span>
                </div>
                <div class="att-pend-right">
                    <span class="att-pend-chars">${model.pendingCharCount}개 캐릭터</span>
                </div>
            </div>

            <!-- 하단: 캐릭터별 출석 관리 -->
            <div class="att-panel att-chars-panel">
                <div class="att-chars-head">
                    <div class="att-chars-title-wrap">
                        <h3 class="att-chars-title">👥 캐릭터별 출석 현황</h3>
                        <span class="att-chars-sub">최대치 도달 · 남은 일수 적은 순으로 자동 정렬 (클릭 시 상세 정보)</span>
                    </div>
                    <div class="att-filter-bar">
                        <button type="button" class="att-filter-btn active" data-filter="all" onclick="setAttendanceFilter('all')">전체 <b>${model.counts.all}</b></button>
                        <button type="button" class="att-filter-btn filter-full" data-filter="full" onclick="setAttendanceFilter('full')">🔴 최대치 도달 <b>${model.counts.full}</b></button>
                        <button type="button" class="att-filter-btn filter-wait" data-filter="pending_att" onclick="setAttendanceFilter('pending_att')">🟡 미출석 <b>${model.counts.pending_att}</b></button>
                        <button type="button" class="att-filter-btn filter-stored" data-filter="stored" onclick="setAttendanceFilter('stored')">📦 보관출석 <b>${model.counts.stored}</b></button>
                        <button type="button" class="att-filter-btn filter-done" data-filter="done" onclick="setAttendanceFilter('done')">🟢 오늘 출석 <b>${model.counts.done}</b></button>
                    </div>
                </div>
                <div id="att-char-grid" class="att-char-grid">
                    ${buildAttendanceCharRowsHtml(model, 'all')}
                </div>
            </div>
        </div>
    `;
}


// ═══════════════════════════════════════════════════════════════
//  📖 정보 탭 (v22 조합법 · 각성책 드랍처 · 캐릭터 조각 획득처)
// ═══════════════════════════════════════════════════════════════
let currentInfoSubTab = 'recipes';
let currentInfoSearch = '';

const INFO_RECIPES = [
    {
        category: '🏆 프레임 장비 명예 조합',
        tag: '명예 조합',
        items: [
            {
                name: '랭커의 왕좌 문장',
                grade: 'mythic',
                ingredients: '랭커의 휘장 + 랭커의 훈장 + 랭커의 배지',
                where: '프레임 창 강화 버튼 옆 「명예 조합」 (재료 중 최고 강화 단계 계승 · 되돌리기 불가)',
                effect: '트뎀 +20% · 받트뎀 -10% · 경험치/드랍 +60% · 공속 +45% · 랭킹pt 1당 트뎀 +0.2%(최대 50%) · 다른 프레임 옵션 +10% · 이속 +75 · 더블크리 +3% · 프레임 드랍 +30% · 드랍 수치 +10%'
            },
            {
                name: '천하제일 무도회 우승 트로피',
                grade: 'mythic',
                ingredients: '챔피언의 휘장 + 훈장 + 수호 문장 + 왕관 + 천하제일 챔피언 벨트',
                where: '프레임 창 「명예 조합」 (인벤/장착/보관함 재료 모두 사용 가능 · 최고 강화 계승)',
                effect: '트뎀 +35% · 받트뎀 -15% · 더블크리 +10% / 데미지 +100% · 공속 +50% · 트뎀 최종 ×1.5 · 받트뎀 최종 ×0.7 · 힘/민/지 +800만 · 세트 +1 · 다른 프레임 옵션 +20% · 퓨전 지속 +60초 / 데미지 +100% · 프레임 드랍 +60% · 고유 2배'
            }
        ]
    },
    {
        category: '⚔️ 장비 승급 · 강화 · 교환 조합',
        tag: '장비 / 교환',
        items: [
            {
                name: '친구 전용 프레임 장비 승급',
                grade: 'unique',
                ingredients: '같은 친구 장비 3개 + 신기루 가루',
                where: '장비창 「승급」 버튼 (강화 단계 계승)',
                effect: '수련 동료(30%) → 정예 전우(60%) → 맹우의 결속(100%) 단계 상승 (계열별 2·4세트 효과)'
            },
            {
                name: '개발용 헬멧 +5 [유물]',
                grade: 'relic',
                ingredients: '개발용 헬멧 +4 + 블루 다이아 10개 (성공 확률 3%)',
                where: '아이템 강화 / 조합',
                effect: '트뎀 +15% · 받트뎀 -5% · 경험치/드랍률 +20% · 공속 +28% · 프레임 장비 수치 상승'
            },
            {
                name: '신화 세트 「로제」 교환',
                grade: 'mythic',
                ingredients: '신화 조각 200개',
                where: '채팅 명령어 "-신화교환" ("-신화조각"으로 보유량 확인 / 잔상 영웅↑ 분해 10% · 균열 첫 클리어 50개)',
                effect: '신화 세트 로제 장비 1개 획득 (영웅~신화 등급 · 신화는 옵션 5줄 고정 · 3/6/9세트 효과)'
            },
            {
                name: '오룡의 팬티 컬렉션 & 교환 (v22 이벤트)',
                grade: 'event',
                ingredients: '오룡의 쪽지[Event] 300개(18호/치치/런치/컬렉션 조합서) · 500개(브루마) · 800개(제국군) · 1,000개(한정 산타 부르마)',
                where: '마을 오룡 NPC (창고존 지급)',
                effect: '산타 부르마의 팬티: 스페셜 도감 S.9 등록 (트뎀 +5% · 더블 크리 확률 +0.5%)'
            },
            {
                name: '명절 선물세트 → 자동 선두콩 전환',
                grade: 'standard',
                ingredients: '명절 선물세트 1개 → 자동 선두콩 1개 (1:1)',
                where: '채팅 "-선물선두" 입력 후 30초 내 "-선물선두 확인" (되돌리기 불가)',
                effect: '보유한 명절 선물세트를 자동 선두콩으로 충전'
            }
        ]
    },
    {
        category: '🌟 신규 영웅 해금 · 특수 각성 · 최종 전직',
        tag: '특수 각성',
        items: [
            {
                name: '영웅 「보자크」 해금',
                grade: 'unique',
                ingredients: '레드콩 1개 + 자마스 보유',
                where: '이벤트 상점 영웅 탭',
                effect: '전투력 영웅 · 랭킹 점수 연동 / Lv3,000 + 기 12단계 이상 「풀파워!!」 변신 (아군 트뎀 지휘 +400%)'
            },
            {
                name: '인조인간 슈퍼 17호',
                grade: 'unique',
                ingredients: '인조인간 17호 Lv5,000 + 각성책:17호 Lv101 + 인조인간 슈퍼 17호[조각] (헬타임존)',
                where: '자마스 특수 각성 NPC',
                effect: '인조인간 17호 특수 각성 (고유 반지 착용 시 기 감소 없음)'
            },
            {
                name: '인조인간 18호 [2차 각성]',
                grade: 'unique',
                ingredients: '각성책:인조인간 18호 Lv100',
                where: '전직 / 각성 NPC',
                effect: '신규 외형 · 능력치 ×10 · 2차 전용 스킬 4종'
            },
            {
                name: '진 · 마인 21호 (랭커 영웅)',
                grade: 'mythic',
                ingredients: '랭킹 30위 이내(인조인간 21호) + 각성책:21호 Lv100 + 진·마인 21호[조각] 100개 + 블루 다이아 1개',
                where: '특수 각성 (각성책 최대 Lv200 확장)',
                effect: 'Lv101부터 「진 · 마인 21호」 변신 가능 (인조인간 연구소에서 각성책 드랍)'
            },
            {
                name: '슈퍼 베이비',
                grade: 'mythic',
                ingredients: '퀘스트 「츠플 왕의 부활」 완료 + 각성책:베이비 Lv150 + 츠플 왕의 핵 착용 + 슈퍼 베이비[조각] 100개 + 블루 다이아 1개',
                where: '자마스 「각성」 ("-츠플"로 퀘스트 확인: 투플 병사 300 → 헬타임존 Lv3 베이비 30 → 투플 보스 5)',
                effect: 'Lv5,000 + 츠플 왕의 핵 착용 상태에서 「슈퍼 베이비」 변신 (초4 라인 상위)'
            },
            {
                name: '그레이트 사이어우먼 비델',
                grade: 'mythic',
                ingredients: '각성책:비델 Lv200 + 그레이트 사이어우먼 비델[조각] 100개 + 블루 다이아 1개',
                where: '자마스 「각성」',
                effect: 'Lv5,000 이상 변신 · 저스티스 체인저 벨트(8색) 착용 시 8색 저스티스 변신 및 전용 개성 스킬'
            },
            {
                name: '야구빠따 야무치',
                grade: 'unique',
                ingredients: '2차 각성 야무치 + 각성책:야무치 Lv200 + 홈런왕의 반지 착용',
                where: '자마스 「각성」 (Lv101~200: 레벨당 200권, 성공 25%) / 반지: 시간의 균열',
                effect: '홈런왕의 반지 착용 시 야구빠따 야무치 변신 (스킬 4개 진화 · 푸른 늑대의 반지 동시 착용 시 황금 늑대)'
            }
        ]
    },
    {
        category: '🐾 피규어 진화 · 각성 · 공방 조합',
        tag: '피규어 공방',
        items: [
            {
                name: '피규어 진화 (2단 / 최종 / 메가)',
                grade: 'standard',
                ingredients: '2단: 피규어 Lv300 + 진화의 돌 1 / 최종: Lv1,500 + 진화의 돌 2 / 메가: Lv3,000 + 메가스톤 1',
                where: '피규어 창 「보관함」',
                effect: '받는 트뎀 감소 1단 5% → 2단 6% → 최종 7% → 메가 7.5% (+피규어 레벨당 0.005%)'
            },
            {
                name: '후원 피규어 각성',
                grade: 'relic',
                ingredients: '해당 피규어 Lv5 (기라티나·아르세우스 9강) + 피규어 Lv3,000 + 블루/회색콩 1개 + 각성석 1개',
                where: '후원 상점 피규어 탭 「피규어 각성」',
                effect: '외형 변경(이로치 등) + 장착 효과 · 보유 효과 1단계 추가'
            },
            {
                name: '피규어 공방 제작 (돌 / 알 / 갈림길 / 훈련)',
                grade: 'standard',
                ingredients: '진화의 돌: 조각 30 + 에너지 3,000 (주 3회) / 알: 조각 50 + 에너지 5,000 / 갈림길 변경: 조각 20 / 훈련(Lv+1): 에너지 1,000',
                where: '피규어 창 「공방」',
                effect: '피규어 진화·부화 재료 제작 및 레벨 육성 (레벨 바치기: Lv-100 → 조각 +10, Lv3,000↑)'
            },
            {
                name: '포켓몬 피규어 66종 승급 (★1 → ★5 이로치)',
                grade: 'unique',
                ingredients: '해당 피규어 조각 50 / 100 / 150 / 200 + 금괴 10만 / 30만 / 100만 / 300만',
                where: '피규어 창 「보관함」 (레이드/헬레이드 피규어 캡슐 획득)',
                effect: '별 상승 시 포켓몬 진화 + 전용 타입 효과 강화 (투지/수호/행운), ★5 달성 시 이로치'
            }
        ]
    },
    {
        category: '🚀 타임캡슐 우주선 & 헬타임캡슐 조합법',
        tag: '타임캡슐',
        items: [
            {
                name: '타임캡슐 우주선 LV1',
                grade: 'standard',
                ingredients: '바비디의 지팡이 + 시간의 보석 + 레드스톤',
                where: '타임캡슐 우주선 조합 (입장 480초)',
                effect: '드랍템: 사오공의 낡은 여의봉 · 도복 / 사오공의 여의봉 · 도복 · 가방'
            },
            {
                name: '타임캡슐 우주선 LV2',
                grade: 'standard',
                ingredients: '타임캡슐 우주선 LV1 + 시간의 보석 + 블루스톤',
                where: '타임캡슐 우주선 조합 (입장 480초)',
                effect: '드랍템: 오천크스의 낡은 수련팔찌 · 낡은 갑옷 / 오천크스의 수련팔찌 · 갑옷 · 가방'
            },
            {
                name: '타임캡슐 우주선 LV3',
                grade: 'relic',
                ingredients: '타임캡슐 우주선 LV2 + 시간의 보석 + 그린스톤',
                where: '타임캡슐 우주선 조합 (입장 480초)',
                effect: '드랍템: 쟈넨바의 낡은 팔찌 · 낡은 신발 / 쟈넨바의 팔찌 · 신발 · 보석'
            },
            {
                name: '타임캡슐 우주선 LV4',
                grade: 'relic',
                ingredients: '타임캡슐 우주선 LV3 + 시간의 보석 + 레드스톤',
                where: '타임캡슐 우주선 조합 (입장 480초)',
                effect: '드랍템: 쟈넨바의 낡은 팔찌LV2 · 낡은 신발LV2 / 쟈넨바의 팔찌LV2 · 신발LV2 · 보석LV2'
            },
            {
                name: '헬타임캡슐 우주선 LV1',
                grade: 'unique',
                ingredients: '쟈넨바의 보석 + 쟈넨바의 보석LV2 + 오천크스의 가방 + 사오공의 가방 + 변화의 보석',
                where: '헬타임캡슐 우주선 조합 (입장 480초)',
                effect: '드랍템: 베이비의 팔찌 · 신발 · 보석'
            },
            {
                name: '헬타임캡슐 우주선 LV2',
                grade: 'mythic',
                ingredients: '베이비의 팔찌 + 베이비의 신발 + 베이비의 보석 + 헬타임캡슐 우주선 LV1',
                where: '헬타임캡슐 우주선 조합 (입장 480초)',
                effect: '드랍템: 베이비의 팔찌LV2 · 신발LV2 · 보석LV2'
            }
        ]
    }
];

const INFO_AWAKENING_BOOKS = [
    {
        group: '필드 보스',
        place: '슈퍼 갈릭 주니어',
        rateNote: '필드 보스',
        books: ['카카로트', '야무치 (최대 Lv200)', '크리링', '비델 (최대 Lv200)', '미스터 사탄 (최대 Lv50)', '천사 아리', '유린', '심벌']
    },
    {
        group: '필드 보스',
        place: '사이어인의 왕자 베지터',
        rateNote: '필드 보스',
        books: ['리쿰', '버터', '지스', '굴드', '캡틴 기뉴', '부르마', '도도리아 (최대 Lv200)', '자봉']
    },
    {
        group: '인스턴스 던전',
        place: '인던 학선인',
        rateNote: '일반 2% · 보스 50%',
        books: ['천진반', '블루장군', '박테리안 (최대 Lv200)', '우마왕 (최대 Lv200)', '인조인간 8호 (최대 Lv200)']
    },
    {
        group: '인스턴스 던전',
        place: '인던 로드 슬러그',
        rateNote: '일반 2% · 보스 50%',
        books: ['피콜로', '로드 슬러그', '네일', '하이야 드래곤']
    },
    {
        group: '인스턴스 던전',
        place: '인던 셀 퍼펙트',
        rateNote: '일반 2% · 보스 50%',
        books: ['어린 손오반 (최대 Lv50)', '셀', '인조인간 16호', '인조인간 17호', '인조인간 18호', '인조인간 19호', '인조인간 20호']
    },
    {
        group: '인스턴스 던전',
        place: '인던 닥터 위로',
        rateNote: '일반 2% · 보스 50%',
        books: ['무천도사', '인조인간 13호', '인조인간 14호 (최대 Lv200)', '인조인간 15호 (최대 Lv200)']
    },
    {
        group: '인스턴스 던전',
        place: '인던 빅게테스타',
        rateNote: '일반 1% · 보스 50%',
        books: ['쿠우라', '프리저', '메탈 쿠우라', '콜드대왕']
    },
    {
        group: '인스턴스 던전',
        place: '인던 바비디의 우주선',
        rateNote: '일반 1% · 보스 50%',
        books: ['데브라', '바비디', '마인부우', '야콩', '우부']
    },
    {
        group: '인스턴스 던전',
        place: '인던 저승 · 쟈넨바의 세계',
        rateNote: '일반 2% · 보스 50%',
        books: ['쟈넨바', '타피온', '파이크한']
    },
    {
        group: '인스턴스 던전',
        place: '인던 투플 행성',
        rateNote: '일반 1% · 보스 50%',
        books: ['베이비', '리루도', '팡']
    },
    {
        group: '인스턴스 던전 (신규)',
        place: '인던 인조인간 연구소',
        rateNote: 'v22 신규 인던',
        books: ['인조인간 21호 (신규 · 최대 Lv200)']
    },
    {
        group: '타임캡슐 우주선',
        place: '타임존 Lv1',
        rateNote: '입장 480초',
        books: ['라데츠', '내퍼', '버독', '농부']
    },
    {
        group: '타임캡슐 우주선',
        place: '타임존 Lv2',
        rateNote: '입장 480초',
        books: ['손오천', '트랭크스(어린)', '농부']
    },
    {
        group: '타임캡슐 우주선',
        place: '타임존 Lv3',
        rateNote: '입장 480초',
        books: ['타레스', '트랭크스(미래)', '농부']
    },
    {
        group: '타임캡슐 우주선',
        place: '타임존 Lv4',
        rateNote: '베지터 확률 1.25% 상향',
        books: ['베지터 (1.25%)', '킹 베지터', '농부']
    },
    {
        group: '헬타임캡슐 우주선',
        place: '헬타임존',
        rateNote: '변경 없음 · 입장 480초',
        books: ['블랙 오공']
    }
];

const INFO_CHAR_SHARDS = [
    {
        tier: '헬타임존 Lv1 · Lv2 · Lv3 공통',
        badge: 'Lv1 ~ Lv3',
        tone: 'tier-all',
        note: '초4 브로리 조각은 다른 조각 대비 1/4 확률',
        shards: [
            '골든 프리저', '초4 손오공', '초4 베지터', '로제 라데츠', '풀파워 셀',
            '슈퍼 쟈넨바', '순수악 마인부우', '골든 쿠우라', '골든 콜드대왕',
            '인조인간 슈퍼 17호', '벌크업 무천도사', '각성 미스틱손오반',
            '로제3 블랙 오공', '초4 브로리 (1/4 확률)'
        ]
    },
    {
        tier: '헬타임존 Lv2 · Lv3 전용',
        badge: 'Lv2 ~ Lv3',
        tone: 'tier-mid',
        note: 'v22 신규 특수 각성 캐릭터 조각',
        shards: ['진 · 마인 21호', '그레이트 사이어우먼 비델']
    },
    {
        tier: '헬타임존 Lv3 전용',
        badge: 'Lv3 ONLY',
        tone: 'tier-top',
        note: '최상위 구간 전용 드랍 조각',
        shards: ['골든 하이야 드래곤', '슈퍼 베이비']
    }
];

function highlightInfoText(text, query) {
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="info-mark">$1</mark>');
}

function buildInfoRecipesHtml(query) {
    const q = (query || '').trim().toLowerCase();
    let html = '';
    let matchTotal = 0;

    INFO_RECIPES.forEach(sec => {
        const filtered = sec.items.filter(it => {
            if (!q) return true;
            return (
                sec.category.toLowerCase().includes(q) ||
                it.name.toLowerCase().includes(q) ||
                it.ingredients.toLowerCase().includes(q) ||
                it.where.toLowerCase().includes(q) ||
                it.effect.toLowerCase().includes(q)
            );
        });
        if (filtered.length === 0) return;
        matchTotal += filtered.length;

        const cardsHtml = filtered.map(it => `
            <div class="info-recipe-card grade-${it.grade}">
                <div class="info-recipe-head">
                    <span class="info-recipe-name">${highlightInfoText(it.name, query)}</span>
                    <span class="info-recipe-tag">${sec.tag}</span>
                </div>
                <div class="info-recipe-row">
                    <span class="info-lbl lbl-mat">📦 재료/조건</span>
                    <span class="info-val">${highlightInfoText(it.ingredients, query)}</span>
                </div>
                <div class="info-recipe-row">
                    <span class="info-lbl lbl-where">📍 위치/방법</span>
                    <span class="info-val">${highlightInfoText(it.where, query)}</span>
                </div>
                <div class="info-recipe-row">
                    <span class="info-lbl lbl-eff">✨ 주요 효과</span>
                    <span class="info-val val-eff">${highlightInfoText(it.effect, query)}</span>
                </div>
            </div>
        `).join('');

        html += `
            <div class="info-section-block">
                <div class="info-sec-title">${sec.category} <span class="info-sec-cnt">${filtered.length}</span></div>
                <div class="info-recipe-grid">${cardsHtml}</div>
            </div>
        `;
    });

    if (matchTotal === 0) {
        return `<div class="info-empty">「${query}」에 해당하는 조합법이 없습니다.</div>`;
    }
    return html;
}

function buildInfoBooksHtml(query) {
    const q = (query || '').trim().toLowerCase();
    const filtered = INFO_AWAKENING_BOOKS.filter(loc => {
        if (!q) return true;
        return (
            loc.place.toLowerCase().includes(q) ||
            loc.group.toLowerCase().includes(q) ||
            loc.books.some(b => b.toLowerCase().includes(q))
        );
    });

    const tipBanner = `
        <div class="info-tip-banner">
            <div>💡 <b>v22 각성책 재배치 안내</b>: 채팅 <code>-개인책</code>으로 보스별 원하는 각성책 1종만 골라 드랍 가능 · <code>-개인</code>에서 「다 올린 책 빼기」 설정 가능</div>
            <div class="info-tip-sub">※ 최대 Lv50: 미스터 사탄, 어린 손오반 / 최대 Lv200 확장: 도도리아, 박테리안, 우마왕, 인조인간 14·15·8호, 야무치, 인조인간 21호</div>
        </div>
    `;

    if (filtered.length === 0) {
        return tipBanner + `<div class="info-empty">「${query}」에 해당하는 각성책/사냥터가 없습니다.</div>`;
    }

    const cardsHtml = filtered.map(loc => {
        const chips = loc.books.map(b => {
            const isMatch = q && b.toLowerCase().includes(q);
            const isNew = b.includes('신규');
            const isMax200 = b.includes('Lv200');
            const cls = `${isMatch ? 'chip-match' : ''} ${isNew ? 'chip-new' : ''} ${isMax200 ? 'chip-lv200' : ''}`.trim();
            return `<span class="info-book-chip ${cls}">${highlightInfoText(b, query)}</span>`;
        }).join('');

        return `
            <div class="info-drop-card">
                <div class="info-drop-head">
                    <div>
                        <div class="info-drop-group">${loc.group}</div>
                        <div class="info-drop-place">${highlightInfoText(loc.place, query)}</div>
                    </div>
                    <span class="info-drop-rate">${loc.rateNote}</span>
                </div>
                <div class="info-chip-wrap">${chips}</div>
            </div>
        `;
    }).join('');

    return tipBanner + `<div class="info-drop-grid">${cardsHtml}</div>`;
}

function buildInfoShardsHtml(query) {
    const q = (query || '').trim().toLowerCase();
    const filtered = INFO_CHAR_SHARDS.filter(sec => {
        if (!q) return true;
        return (
            sec.tier.toLowerCase().includes(q) ||
            sec.shards.some(s => s.toLowerCase().includes(q))
        );
    });

    if (filtered.length === 0) {
        return `<div class="info-empty">「${query}」에 해당하는 캐릭터 조각이 없습니다.</div>`;
    }

    const cardsHtml = filtered.map(sec => {
        const chips = sec.shards.map(s => {
            const isMatch = q && s.toLowerCase().includes(q);
            return `<span class="info-book-chip ${isMatch ? 'chip-match' : ''}">${highlightInfoText(s, query)}</span>`;
        }).join('');
        return `
            <div class="info-shard-card ${sec.tone}">
                <div class="info-drop-head">
                    <div>
                        <div class="info-drop-place">${sec.tier}</div>
                        <div class="info-drop-group">${sec.note}</div>
                    </div>
                    <span class="info-shard-badge">${sec.badge}</span>
                </div>
                <div class="info-chip-wrap">${chips}</div>
            </div>
        `;
    }).join('');

    return `<div class="info-shard-list">${cardsHtml}</div>`;
}

const INFO_TITLE_MEMORIES = [
    { name: '거북이 등딱지', where: '제일 처음 마을에서 무천도사의 돌멩이를 무천도사에게 전달' },
    { name: '손오공의 추억', where: '리젠룸 1 ~ 8 보스' },
    { name: '나메크행성의 추억', where: '리젠룸 9 ~ 11 보스' },
    { name: '인조인간들의 추억', where: '리젠룸 12 ~ 13 보스' },
    { name: '마인의 추억', where: '리젠룸 14 보스' },
    { name: '마인부우의 추억', where: '리젠룸 15 ~ 16 보스' },
    { name: '평화로운 추억', where: '리젠룸 17 보스' }
];

const INFO_TITLE_RECIPES = [
    {
        stage: '1단계 · 지구의 강자 트리',
        items: [
            {
                name: '바바의 인정',
                ingredients: '거북이 등딱지 + 바바의 1관문 + 바바의 2관문 + 바바의 3관문 + 바바의 4관문 + 바바의 5관문',
                where: '거북이 등딱지: 처음 마을 / 바바의 관문: 골목 길거리 바바 뒤 파란 포탈'
            },
            {
                name: '약한자 괴롭히는',
                ingredients: '건방진 복서[칭호] + 악랄한 수도승[칭호] + 레드 리본군 RR-1[칭호]',
                where: '리젠룸 1, 2, 3 보스'
            },
            {
                name: '레드 리본군 격퇴',
                ingredients: '메탈릭 중사 퇴치[칭호] + 무라사키 상사 퇴치[칭호] + 블루 장군 퇴치[칭호]',
                where: '리젠룸 4, 5, 6 보스'
            },
            {
                name: '피콜로 군단 격퇴',
                ingredients: '피아노 격퇴[칭호] + 심벌 격퇴[칭호] + 드럼 격퇴[칭호] + 탬버린 격퇴[칭호] + 늙은 킹피콜로 격퇴[칭호] + 젊은 킹피콜로 격퇴[칭호]',
                where: '리젠룸 7'
            },
            {
                name: '지구 지킴이 LV1',
                ingredients: '조합서 + 라데츠의 원한 + 내퍼의 억울함 + 베지터의 분노 + 오자루 베지터 격퇴 + 손오공의 추억 × 30',
                where: '리젠룸 8'
            },
            {
                name: '지구의 강자',
                milestone: true,
                ingredients: '조합서 + 약한자 괴롭히는 + 레드 리본군 격퇴 + 피콜로 군단 격퇴 + 지구 지킴이 LV1 + 바바의 인정',
                where: '1단계 통합 칭호 (조합서 상점)'
            }
        ]
    },
    {
        stage: '2단계 · 나메크성 행성 파괴자 트리',
        items: [
            {
                name: '지구 지킴이 LV2',
                ingredients: '조합서 + 겁쟁이 아폴 + 도도리아 격퇴 + 자봉의 인내 + 자봉 격퇴 + 나메크행성의 추억 × 45',
                where: '리젠룸 9'
            },
            {
                name: '지구 지킴이 LV3',
                ingredients: '조합서 + 굴드의 영혼 + 리쿰의 영혼 + 버터의 영혼 + 지스의 영혼 + 기뉴의 영혼',
                where: '리젠룸 10'
            },
            {
                name: '프리저의 분노',
                ingredients: '조합서 + 프리저의 분노-1단계 + 프리저의 분노-2단계 + 프리저의 분노-3단계 + 프리저의 분노-4단계 + 프리저의 분노-완성체',
                where: '리젠룸 11'
            },
            {
                name: '나메크성 행성 파괴자',
                milestone: true,
                ingredients: '조합서 + 지구의 강자 + 지구 지킴이 LV2 + 지구 지킴이 LV3 + 프리저의 분노 + 나메크행성의 추억 × 50',
                where: '2단계 통합 칭호 (조합서 상점)'
            }
        ]
    },
    {
        stage: '3단계 · 마인부우 조우자 트리',
        items: [
            {
                name: '인조인간 저지',
                ingredients: '조합서 + 인조인간 16호의 슬픔 + 인조인간 17호의 분노 + 인조인간 18호의 공포 + 인조인간 19호의 나태 + 인조인간 20호의 분노',
                where: '리젠룸 12'
            },
            {
                name: '셀 완성체 압도',
                ingredients: '조합서 + 셀의 오만-1단계 + 셀의 오만-2단계 + 셀주니어 격퇴 + 셀완성체의 오만 + 인조인간들의 추억 × 50',
                where: '리젠룸 13'
            },
            {
                name: '바비디 압도',
                ingredients: '조합서 + 야콩 격퇴 + 마인 베지터의 희생 + 데브라 격퇴 + 바비디 격퇴 + 마인의 추억 × 65',
                where: '리젠룸 14'
            },
            {
                name: '마인부우 조우자',
                milestone: true,
                ingredients: '조합서 + 나메크성 행성 파괴자 + 인조인간 저지 + 셀 완성체 압도 + 바비디 압도 + 마인의 추억 × 75',
                where: '3단계 통합 칭호 (조합서 상점)'
            }
        ]
    },
    {
        stage: '4단계 · 새로운 시작 트리',
        items: [
            {
                name: '마인부우 개과천선',
                ingredients: '조합서 + 마인부우 격퇴 + 이블부우 격퇴 + 슈퍼부우 격퇴 + 슈퍼부우[피콜로]의 지식 + 마인부우의 추억 × 60',
                where: '리젠룸 15'
            },
            {
                name: '키드부우 환생',
                ingredients: '조합서 + 미스터사탄 폭행 + 슈퍼부우[오반] 격퇴 + 슈퍼부우[오천크스] 격퇴 + 키드부우 격퇴 + 마인부우의 추억 × 75',
                where: '리젠룸 16'
            },
            {
                name: '학교 생활',
                ingredients: '조합서 + 비델의 열정 + 초사이어인2 - 손오반의 분노 + 치치의 공포 + 그레이트 사이어맨의 정의 + 평화로운 추억 × 90',
                where: '리젠룸 17'
            },
            {
                name: '새로운 시작',
                milestone: true,
                ingredients: '조합서 + 마인부우 조우자 + 마인부우 개과천선 + 키드부우 환생 + 학교 생활 + 평화로운 추억 × 100',
                where: '4단계 통합 칭호 (조합서 상점)'
            }
        ]
    },
    {
        stage: '🏆 최종 단계 · 영웅의 신전',
        items: [
            {
                name: '영웅의 신전',
                milestone: true,
                final: true,
                ingredients: '새로운 시작[칭호] + 베지트의 만능장갑[영웅] + 베지트의 만능반지[영웅] + 베지트의 신발[영웅] + 베지트의 도복[영웅] + 영웅의 신전 조합서',
                where: '영웅 베지트'
            }
        ]
    }
];

function buildInfoTitlesHtml(query) {
    const q = (query || '').trim().toLowerCase();

    const memChips = INFO_TITLE_MEMORIES.map(m => {
        const isMatch = q && (m.name.toLowerCase().includes(q) || m.where.toLowerCase().includes(q));
        return `<div class="info-mem-item ${isMatch ? 'is-match' : ''}">
            <span class="info-mem-name">${highlightInfoText(m.name, query)}</span>
            <span class="info-mem-where">${highlightInfoText(m.where, query)}</span>
        </div>`;
    }).join('');

    const memBanner = `
        <div class="info-mem-banner">
            <div class="info-mem-title">✨ 칭호 핵심 재료 (추억 · 거북이 등딱지) 획득처</div>
            <div class="info-mem-grid">${memChips}</div>
        </div>
    `;

    let html = '';
    let matchTotal = 0;

    INFO_TITLE_RECIPES.forEach(sec => {
        const filtered = sec.items.filter(it => {
            if (!q) return true;
            return (
                sec.stage.toLowerCase().includes(q) ||
                it.name.toLowerCase().includes(q) ||
                it.ingredients.toLowerCase().includes(q) ||
                it.where.toLowerCase().includes(q)
            );
        });
        if (filtered.length === 0) return;
        matchTotal += filtered.length;

        const cardsHtml = filtered.map(it => {
            const cls = it.final ? 'grade-mythic is-title-final' : (it.milestone ? 'grade-unique is-title-milestone' : '');
            const tag = it.final ? '최종 칭호' : (it.milestone ? '단계 통합' : '하위 칭호');
            return `
                <div class="info-recipe-card ${cls}">
                    <div class="info-recipe-head">
                        <span class="info-recipe-name">${highlightInfoText(it.name, query)}</span>
                        <span class="info-recipe-tag">${tag}</span>
                    </div>
                    <div class="info-recipe-row">
                        <span class="info-lbl lbl-mat">📦 조합법</span>
                        <span class="info-val">${highlightInfoText(it.ingredients, query)}</span>
                    </div>
                    <div class="info-recipe-row">
                        <span class="info-lbl lbl-where">📍 장소</span>
                        <span class="info-val">${highlightInfoText(it.where, query)}</span>
                    </div>
                </div>
            `;
        }).join('');

        html += `
            <div class="info-section-block">
                <div class="info-sec-title">${sec.stage} <span class="info-sec-cnt">${filtered.length}</span></div>
                <div class="info-recipe-grid">${cardsHtml}</div>
            </div>
        `;
    });

    if (matchTotal === 0) {
        return memBanner + `<div class="info-empty">「${query}」에 해당하는 칭호 조합법이 없습니다.</div>`;
    }
    return memBanner + html;
}

const INFO_COMMANDS = [
    {
        category: '💾 저장 · 종료 · 기본 확인',
        items: [
            { cmd: '-저장', desc: '현재 캐릭터 데이터 저장 (v22부터 초4 등 변신 상태에서도 정상 저장)' },
            { cmd: '-나가기', desc: '자동 저장 후 3초 뒤 게임 종료 (저장 불가 상태면 나가지 않고 안내 · "-종료" 동일)' },
            { cmd: '-모진', desc: '현재 모험 진행도 확인 ("-모험진행도" 단축 명령어)' },
            { cmd: '-랭킹', desc: '랭킹 창 열기 (유저 · 기여 · 열정 · 무한탑 랭킹 50위까지 확인)' }
        ]
    },
    {
        category: '🗼 무한탑 · 이동 · 전투',
        items: [
            { cmd: '-무한탑', desc: '무한탑 입장 (전용 방 · 일반층 40초 / 10층마다 보스 90초)' },
            { cmd: '-탑나가기', desc: '무한탑에서 마을로 퇴장' },
            { cmd: '-h2', desc: '영웅의 신전 앞 안전 지대로 이동 (모험 진행도 16,001 이상 사용 가능)' },
            { cmd: '-퓨전', desc: '퓨전 변신 실행 (사망 상태에서는 부활 후 처리)' }
        ]
    },
    {
        category: '💪 극한 수련 포인트 (마지막 입력 3초 뒤 1회 자동 저장)',
        items: [
            { cmd: '-근력 / -올근력', desc: '극한 근력 투자 (1만=트뎀 ×1.5, 2만=×2 / 1만 초과 시 더블크리 데미지 +10%p/1만, 최대 +50%p)' },
            { cmd: '-근성 / -올근성', desc: '극한 근성 투자 (평타·트리거 피해 감소: 5천 -33%, 1만 -50%, 3만 -75%, 9만 -90%)' },
            { cmd: '-탐구 / -올탐구', desc: '극한 탐구 투자 (추가 경험치 / 3만 초과 시 무한탑 방치 보상 +5%/1만, 최대 +30%)' },
            { cmd: '-행운 / -올행운', desc: '극한 행운 투자 (1만 초과 시 더블크리 확률 +0.2%p/1만, 최대 +2%p)' }
        ]
    },
    {
        category: '🎒 개인 드랍 설정 · 아이템 · 교환',
        items: [
            { cmd: '-개인', desc: '개인 드랍 설정 창 (각성책 다 올린 책 빼기 · 인던/이벤트/우주/레이드/도감 드랍 ON/OFF)' },
            { cmd: '-개인책', desc: '보스별로 드랍할 각성책 1종만 골라 지정 (계정 저장 · 다시 누르면 해제)' },
            { cmd: '-아이템드랍', desc: '일반 아이템 드랍 ON/OFF (꺼도 조합 재료 프리저의 구슬조각은 드랍)' },
            { cmd: '-신화조각', desc: '보유 중인 신화 조각 개수 확인 (잔상 영웅↑ 분해 10% · 시간의 균열 첫 클리어 50개)' },
            { cmd: '-신화교환', desc: '신화 조각 200개로 신화 세트 「로제」 장비 1개 교환' },
            { cmd: '-선물선두', desc: '명절 선물세트를 자동 선두콩으로 1:1 전환 (입력 후 30초 안에 "-선물선두 확인", 되돌리기 불가)' }
        ]
    },
    {
        category: '👼 엔젤 포인트 · 이벤트 · 퀘스트 · 꾸미기',
        items: [
            { cmd: '-엔젤', desc: '엔젤 포인트 창 열기 (천사 계급 · 경험치 · 주고받기 · 축복 · 오라 관리)' },
            { cmd: '-축복', desc: '엔젤 포인트 1 소모 → 방 전체 30분간 경험치 +20% · 드랍 +10% · 인연 +20% (최대 2시간 연장)' },
            { cmd: '-천사오라', desc: '천사 계급 날개 오라 보이기 / 숨기기 전환' },
            { cmd: '-시즌', desc: 'v22 시즌 이벤트 3단계 진행 상황 확인 및 보상 수령 (회색콩 · 신화 조각)' },
            { cmd: '-추석', desc: '단풍잎 이벤트 교환 창 열기' },
            { cmd: '-츠플', desc: '슈퍼 베이비 특수 각성 퀘스트 「츠플 왕의 부활」 진행 상황 확인' },
            { cmd: '-창고4', desc: '신규 창고 스킨 선택 (은하계 요정 Lv2 · 은하계 여신 등)' },
            { cmd: '-날개4', desc: '신규 날개 스킨 선택 (창세 날개 · 태초의 날개 등)' }
        ]
    }
];

function copyInfoCommand(cmdText, el) {
    const primary = String(cmdText || '').split('/')[0].trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(primary).catch(() => {});
    }
    if (el) {
        el.classList.add('copied');
        const old = el.getAttribute('data-orig') || el.textContent;
        el.setAttribute('data-orig', old);
        el.textContent = '✔ 복사됨';
        setTimeout(() => {
            el.classList.remove('copied');
            el.textContent = old;
        }, 1100);
    }
}
window.copyInfoCommand = copyInfoCommand;

function buildInfoCommandsHtml(query) {
    const q = (query || '').trim().toLowerCase();
    const noteBanner = `
        <div class="info-tip-banner">
            <div>⌨️ <b>명령어 클릭 시 바로 복사</b>됩니다. 게임 채팅창에 <code>Ctrl+V</code>로 붙여넣어 사용하세요.</div>
            <div class="info-tip-sub">※ v22 변경사항: <code>-출첵</code> 명령어는 삭제되었습니다. (화면 아래 출석 버튼 사용 / 총 링크 5억 이상 자동 출석 유지)</div>
        </div>
    `;

    let html = '';
    let matchTotal = 0;

    INFO_COMMANDS.forEach(sec => {
        const filtered = sec.items.filter(it => {
            if (!q) return true;
            return (
                sec.category.toLowerCase().includes(q) ||
                it.cmd.toLowerCase().includes(q) ||
                it.desc.toLowerCase().includes(q)
            );
        });
        if (filtered.length === 0) return;
        matchTotal += filtered.length;

        const rowsHtml = filtered.map(it => `
            <div class="info-cmd-card">
                <button type="button" class="info-cmd-pill" onclick="copyInfoCommand('${it.cmd.replace(/'/g, "\\'")}', this)" title="클릭하여 명령어 복사">${highlightInfoText(it.cmd, query)}</button>
                <div class="info-cmd-desc">${highlightInfoText(it.desc, query)}</div>
            </div>
        `).join('');

        html += `
            <div class="info-section-block">
                <div class="info-sec-title">${sec.category} <span class="info-sec-cnt">${filtered.length}</span></div>
                <div class="info-cmd-grid">${rowsHtml}</div>
            </div>
        `;
    });

    if (matchTotal === 0) {
        return noteBanner + `<div class="info-empty">「${query}」에 해당하는 명령어가 없습니다.</div>`;
    }
    return noteBanner + html;
}

const INFO_ADV_NOTES = {
    17000: '-h2 순간이동 해금 (16,001 이상)',
    24100: 'Stage 8 (1단계)',
    24200: 'Stage 8 (2단계)',
    24300: 'Stage 8 (3단계)',
    24400: 'Stage 8 (4단계)',
    24500: 'Stage 8 (5단계)',
    24600: 'Stage 8 (6단계)',
    24700: 'Stage 8 (7단계)',
    24800: 'Stage 8 (8단계)',
    24900: 'Stage 8 (9단계)',
    25000: 'Stage 8 (10단계)',
    26000: 'v22 신규 · 필드 15 몬스터 처치 (약탈자·로봇 25% / 그림자 전사 100%)',
    27000: 'v22 신규 · 필드 15 몬스터 드랍 (약탈자·로봇 1% / 그림자 전사 3%)',
    28000: 'v22 신규 · 필드 15 차원 균열 잔재 3웨이브 → 균열 수호자 3분 내 처치 (+25)',
    29000: 'v22 신규 · 필드 15 북쪽 심판의 광장 모험 보스 (10초마다 재등장)',
    30000: 'v22 신규 · 마을 지구 지키미 오른쪽 관문 → 3초 대기, 5분 내 보스 처치 (+100 × 10단계)'
};

function buildInfoAdventureHtml(query) {
    const q = (query || '').trim().toLowerCase();
    const banner = `
        <div class="info-tip-banner">
            <div>🗺️ <b>v22 최대 모험진행도: 30,000</b> (Stage 9 셀 게임 경기장까지 총 ${ADVENTURE_STAGES.length}구간)</div>
            <div class="info-tip-sub">※ 채팅 <code>-모진</code>으로 현재 모험 진행도 확인 · 25,001 ~ 30,000 구간은 v22 신규 필드 15 &amp; Stage 9 구간입니다.</div>
        </div>
    `;

    let prev = -1;
    const rows = ADVENTURE_STAGES.map((st, idx) => {
        const start = prev + 1;
        const end = st.maxVal;
        prev = end;
        const rangeText = start === end ? formatNumber(end) : `${formatNumber(start)} ~ ${formatNumber(end)}`;
        const note = INFO_ADV_NOTES[end] || '';
        const isV22 = end > 25000;
        return { idx: idx + 1, rangeText, name: st.name, note, isV22 };
    }).filter(r => {
        if (!q) return true;
        return (
            r.rangeText.toLowerCase().includes(q) ||
            r.rangeText.replace(/,/g, '').includes(q) ||
            r.name.toLowerCase().includes(q) ||
            r.note.toLowerCase().includes(q)
        );
    });

    if (rows.length === 0) {
        return banner + `<div class="info-empty">「${query}」에 해당하는 모험 진행도 구간이 없습니다.</div>`;
    }

    const trs = rows.map(r => `
        <tr class="${r.isV22 ? 'adv-row-v22' : ''}">
            <td class="adv-col-range">${highlightInfoText(r.rangeText, query)}</td>
            <td class="adv-col-name">
                ${r.isV22 ? '<span class="adv-v22-tag">v22</span>' : ''}
                ${highlightInfoText(r.name, query)}
            </td>
            <td class="adv-col-note">${r.note ? highlightInfoText(r.note, query) : '-'}</td>
        </tr>
    `).join('');

    return banner + `
        <div class="info-adv-table-wrap">
            <table class="info-adv-table">
                <thead>
                    <tr>
                        <th style="width: 24%;">모험 진행도 구간</th>
                        <th style="width: 28%;">단계명</th>
                        <th style="width: 48%;">공략 / 비고</th>
                    </tr>
                </thead>
                <tbody>${trs}</tbody>
            </table>
        </div>
    `;
}

function renderInfoBodyOnly() {
    const bodyEl = document.getElementById('info-tab-body');
    if (!bodyEl) return;
    if (currentInfoSubTab === 'recipes') {
        bodyEl.innerHTML = buildInfoRecipesHtml(currentInfoSearch);
    } else if (currentInfoSubTab === 'titles') {
        bodyEl.innerHTML = buildInfoTitlesHtml(currentInfoSearch);
    } else if (currentInfoSubTab === 'books') {
        bodyEl.innerHTML = buildInfoBooksHtml(currentInfoSearch);
    } else if (currentInfoSubTab === 'commands') {
        bodyEl.innerHTML = buildInfoCommandsHtml(currentInfoSearch);
    } else if (currentInfoSubTab === 'adventure') {
        bodyEl.innerHTML = buildInfoAdventureHtml(currentInfoSearch);
    } else {
        bodyEl.innerHTML = buildInfoShardsHtml(currentInfoSearch);
    }
}

function switchInfoSubTab(subTab) {
    currentInfoSubTab = subTab;
    const container = document.getElementById('col-info');
    if (!container) return;
    container.querySelectorAll('.info-subtab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.subtab === subTab);
    });
    renderInfoBodyOnly();
}

function onInfoSearchInput(val) {
    currentInfoSearch = val || '';
    const clearBtn = document.getElementById('info-search-clear');
    if (clearBtn) clearBtn.style.display = currentInfoSearch ? 'inline-flex' : 'none';
    renderInfoBodyOnly();
}

function clearInfoSearch() {
    const input = document.getElementById('info-search-input');
    if (input) input.value = '';
    onInfoSearchInput('');
}

function renderInfoTab() {
    const container = document.getElementById('col-info');
    if (!container) return;

    const totalRecipes = INFO_RECIPES.reduce((acc, s) => acc + s.items.length, 0);
    const totalTitles = INFO_TITLE_RECIPES.reduce((acc, s) => acc + s.items.length, 0);
    const totalBookPlaces = INFO_AWAKENING_BOOKS.length;
    const totalShards = INFO_CHAR_SHARDS.reduce((acc, s) => acc + s.shards.length, 0);
    const totalCommands = INFO_COMMANDS.reduce((acc, s) => acc + s.items.length, 0);

    container.innerHTML = `
        <div class="info-dashboard">
            <div class="info-toolbar">
                <div class="info-subtabs">
                    <button type="button" class="info-subtab-btn ${currentInfoSubTab === 'recipes' ? 'active' : ''}" data-subtab="recipes" onclick="switchInfoSubTab('recipes')">🛠️ 조합법 · 특수각성 <b>${totalRecipes}</b></button>
                    <button type="button" class="info-subtab-btn ${currentInfoSubTab === 'titles' ? 'active' : ''}" data-subtab="titles" onclick="switchInfoSubTab('titles')">🏅 칭호 조합법 <b>${totalTitles}</b></button>
                    <button type="button" class="info-subtab-btn ${currentInfoSubTab === 'books' ? 'active' : ''}" data-subtab="books" onclick="switchInfoSubTab('books')">📚 각성책 드랍처 <b>${totalBookPlaces}곳</b></button>
                    <button type="button" class="info-subtab-btn ${currentInfoSubTab === 'shards' ? 'active' : ''}" data-subtab="shards" onclick="switchInfoSubTab('shards')">💎 캐릭터 조각 <b>${totalShards}종</b></button>
                    <button type="button" class="info-subtab-btn ${currentInfoSubTab === 'adventure' ? 'active' : ''}" data-subtab="adventure" onclick="switchInfoSubTab('adventure')">🗺️ 모험진행도 <b>${ADVENTURE_STAGES.length}</b></button>
                    <button type="button" class="info-subtab-btn ${currentInfoSubTab === 'commands' ? 'active' : ''}" data-subtab="commands" onclick="switchInfoSubTab('commands')">⌨️ 명령어 <b>${totalCommands}</b></button>
                </div>
                <div class="info-search-box">
                    <span class="info-search-icon">🔍</span>
                    <input type="text" id="info-search-input" value="${currentInfoSearch}" placeholder="캐릭터명 · 아이템명 · 사냥터 검색..." oninput="onInfoSearchInput(this.value)" autocomplete="off">
                    <button type="button" id="info-search-clear" class="info-search-clear" style="display:${currentInfoSearch ? 'inline-flex' : 'none'};" onclick="clearInfoSearch()" title="초기화">✕</button>
                </div>
            </div>
            <div id="info-tab-body" class="info-tab-body"></div>
        </div>
    `;
    renderInfoBodyOnly();
}

window.renderInfoTab = renderInfoTab;
window.switchInfoSubTab = switchInfoSubTab;
window.onInfoSearchInput = onInfoSearchInput;
window.clearInfoSearch = clearInfoSearch;

// ═══════════════════════════════════════════════════════
//  공용창고 & 캐릭터 창고1·2 전용 탭 (배낭현황 오른쪽)
// ═══════════════════════════════════════════════════════
let selectedStorageSlot = 1;
let selectedCharStorageSubTab = 1; // 1: 창고 1, 2: 창고 2
let storageSearchQuery = '';
let storageOnlyMatched = false;

function onStorageSearchInput(val) {
    storageSearchQuery = (val || '').trim();
    const clearBtn = document.getElementById('storage-search-clear');
    if (clearBtn) clearBtn.style.display = storageSearchQuery ? 'inline-flex' : 'none';
    renderStorageTab(true);
}

function clearStorageSearch() {
    storageSearchQuery = '';
    const inp = document.getElementById('storage-search-input');
    if (inp) inp.value = '';
    const clearBtn = document.getElementById('storage-search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    renderStorageTab(false);
}

function toggleStorageOnlyMatched(checked) {
    storageOnlyMatched = Boolean(checked);
    renderStorageTab(false);
}

function parseCharStorageData(rawStr) {
    if (!rawStr || typeof rawStr !== 'string') {
        return { unlocked: 12, tab1: Array(48).fill(null), tab2: Array(48).fill(null) };
    }
    const parts = rawStr.split(';');
    const unlocked = parts.length >= 2 ? (parseInt(parts[1]) || 12) : 12;
    const itemsStr = parts.length >= 3 ? parts.slice(2).join(';') : '';
    const rawSlots = itemsStr ? itemsStr.split(',') : [];
    const parseRange = (start, end) => {
        const arr = [];
        for (let i = start; i < end; i++) {
            const entry = (rawSlots[i] || '').trim();
            if (!entry || entry === '0') {
                arr.push(null);
            } else {
                const [code, cntStr] = entry.split(':');
                arr.push({ code: (code || '').trim(), count: parseInt(cntStr) || 0 });
            }
        }
        return arr;
    };
    return {
        unlocked,
        tab1: parseRange(0, 48),
        tab2: parseRange(48, 96)
    };
}

function getStorageItemDisplayName(code) {
    if (!code) return '-';
    if (typeof window.formatSharedItemName === 'function') {
        return window.formatSharedItemName(code);
    }
    return `공용 아이템 (${code})`;
}

function isStorageItemMatched(item, queryLower) {
    if (!item || !queryLower) return false;
    const displayName = getStorageItemDisplayName(item.code).toLowerCase();
    return displayName.includes(queryLower) || (item.code || '').toLowerCase().includes(queryLower);
}

function renderStorageSlotsGridHtml(slots, unlocked, emptyHintPrefix, lastWho, queryLower, onlyMatched) {
    let usedCount = 0;
    let matchCount = 0;
    const cellsHtml = slots.map((item, idx) => {
        const isUnlocked = idx < unlocked;
        if (!isUnlocked) {
            if (queryLower && onlyMatched) return '';
            return `<div class="inv-slot shared-slot locked" title="잠긴 슬롯 (#${idx + 1})"><span class="slot-num">${idx + 1}</span></div>`;
        }
        if (item) {
            usedCount++;
            const matched = isStorageItemMatched(item, queryLower);
            if (matched) matchCount++;
            if (queryLower && onlyMatched && !matched) return '';
            const displayName = getStorageItemDisplayName(item.code);
            const shortLbl = displayName.length > 7 ? displayName.slice(0, 7) + '…' : displayName;
            const cntText = item.count === 0
                ? '소지'
                : (item.count >= 10000 ? (item.count / 1000).toFixed(1) + 'k' : formatNumber(item.count));
            const titleText = `[${emptyHintPrefix} #${idx + 1}]\n${displayName}\n코드: ${item.code}\n수량: ${item.count === 0 ? '소지' : formatNumber(item.count) + '개'}${lastWho ? `\n최근 저장: ${lastWho}` : ''}`.replace(/"/g, '&quot;');
            const matchCls = queryLower ? (matched ? ' storage-slot-matched' : ' storage-slot-dimmed') : '';
            return `
                <div class="inv-slot shared-slot has-item shared-has-item${matchCls}" title="${titleText}">
                    <div class="shared-item-box">
                        <span class="shared-item-code">${item.code}</span>
                        <span class="shared-item-name">${shortLbl}</span>
                        <span class="shared-item-cnt">${item.count === 0 ? cntText : '×' + cntText}</span>
                    </div>
                </div>`;
        }
        if (queryLower && onlyMatched) return '';
        return `<div class="inv-slot shared-slot"><span class="slot-num">${idx + 1}</span></div>`;
    }).join('');
    return { cellsHtml: cellsHtml || '<div class="empty-placeholder" style="grid-column:1/-1;padding:18px;">일치하는 아이템이 없습니다</div>', usedCount, matchCount };
}

function selectStorageHero(slotNum) {
    selectedStorageSlot = parseInt(slotNum) || 1;
    renderStorageTab();
}

function switchCharStorageSubTab(tabIdx) {
    selectedCharStorageSubTab = (tabIdx === 2) ? 2 : 1;
    renderStorageTab();
}

function renderStorageTab(autoSelectOnSearch = false) {
    const container = document.getElementById('col-storage');
    if (!container) return;
    const rawData = window.currentRawData || {};
    const chars = window.currentUserCharacters || [];
    const queryLower = (storageSearchQuery || '').toLowerCase();
    const countEl = document.getElementById('storage-search-result-count');

    if (Object.keys(rawData).length === 0) {
        container.innerHTML = '<div class="empty-placeholder">유저를 조회하면 창고 현황이 표시됩니다</div>';
        if (countEl) countEl.textContent = '';
        return;
    }

    // 캐릭터별 DBST_{slot} 보유 수량 계산 (신규 67~70+ 슬롯 포함)
    const slotMap = {};
    chars.forEach(c => { slotMap[c.slotNum] = c; });
    let maxSlot = 70;
    chars.forEach(c => { if ((c.slotNum || 0) > maxSlot) maxSlot = c.slotNum; });
    Object.keys(rawData).forEach(k => {
        if (k.startsWith('DATA1_') || k.startsWith('DBST_')) {
            const n = parseInt(k.split('_')[1], 10);
            if (n > maxSlot) maxSlot = n;
        }
    });

    const allSlots = [];
    let totalCharMatches = 0;
    for (let s = 1; s <= maxSlot; s++) {
        const charInfo = slotMap[s];
        const rawDbst = rawData[`DBST_${s}`] || '';
        // 67번 이후 신규 캐릭터는 소유(DATA1 또는 DBST 존재) 시 표시
        if (s > 66 && !charInfo && !rawDbst) continue;
        const parsed = parseCharStorageData(rawDbst);
        const cnt1 = parsed.tab1.filter(Boolean).length;
        const cnt2 = parsed.tab2.filter(Boolean).length;
        const totalItems = cnt1 + cnt2;
        const match1 = queryLower ? parsed.tab1.filter(it => isStorageItemMatched(it, queryLower)).length : 0;
        const match2 = queryLower ? parsed.tab2.filter(it => isStorageItemMatched(it, queryLower)).length : 0;
        const matchTotal = match1 + match2;
        totalCharMatches += matchTotal;
        const name = (charInfo && charInfo.name) || LINK_NAME_MAPPING[s] || `캐릭터 ${s}`;
        allSlots.push({ slotNum: s, name, hasChar: Boolean(charInfo), parsed, cnt1, cnt2, totalItems, match1, match2, matchTotal });
    }

    const visibleSlots = (queryLower && storageOnlyMatched)
        ? allSlots.filter(x => x.matchTotal > 0)
        : allSlots;

    // 검색 시 매칭되는 캐릭터 자동 포커스 / 일반 시 아이템 있는 첫 캐릭터 선택
    const curValid = visibleSlots.find(x => x.slotNum === selectedStorageSlot);
    if (queryLower && autoSelectOnSearch) {
        if (!curValid || curValid.matchTotal === 0) {
            const firstMatch = visibleSlots.find(x => x.matchTotal > 0);
            if (firstMatch) selectedStorageSlot = firstMatch.slotNum;
        }
    } else if (!curValid || (!queryLower && curValid.totalItems === 0 && !rawData[`DBST_${selectedStorageSlot}`])) {
        const firstWithItem = visibleSlots.find(x => x.totalItems > 0);
        if (firstWithItem) selectedStorageSlot = firstWithItem.slotNum;
    }

    const activeSlot = visibleSlots.find(x => x.slotNum === selectedStorageSlot) || visibleSlots[0] || allSlots[0];
    if (queryLower && autoSelectOnSearch && activeSlot) {
        if (selectedCharStorageSubTab === 1 && activeSlot.match1 === 0 && activeSlot.match2 > 0) {
            selectedCharStorageSubTab = 2;
        } else if (selectedCharStorageSubTab === 2 && activeSlot.match2 === 0 && activeSlot.match1 > 0) {
            selectedCharStorageSubTab = 1;
        }
    }

    const heroButtonsHtml = (visibleSlots.length > 0 ? visibleSlots : allSlots).map(h => {
        const isActive = activeSlot && h.slotNum === activeSlot.slotNum;
        const iconHtml = typeof getHeroIconHtml === 'function'
            ? getHeroIconHtml(h.name, h.slotNum, 38)
            : `<span>${h.slotNum}</span>`;
        const badgeHtml = queryLower
            ? (h.matchTotal > 0 ? `<span class="storage-hero-match-cnt">${h.matchTotal}</span>` : '')
            : (h.totalItems > 0 ? `<span class="storage-hero-cnt">${h.totalItems}</span>` : '');
        const matchCls = queryLower
            ? (h.matchTotal > 0 ? ' storage-hero-matched' : ' storage-hero-dimmed')
            : '';
        return `
            <button type="button" class="storage-hero-btn ${isActive ? 'active' : ''} ${h.totalItems > 0 ? 'has-items' : 'is-empty'}${matchCls}" onclick="selectStorageHero(${h.slotNum})" title="${h.name} (창고1: ${h.cnt1} / 창고2: ${h.cnt2})">
                ${iconHtml}
                <span class="storage-hero-name">${h.name}</span>
                ${badgeHtml}
            </button>`;
    }).join('');

    const charSlots = selectedCharStorageSubTab === 2 ? activeSlot.parsed.tab2 : activeSlot.parsed.tab1;
    const charRes = renderStorageSlotsGridHtml(
        charSlots,
        activeSlot.parsed.unlocked,
        `${activeSlot.name} 창고${selectedCharStorageSubTab}`,
        '',
        queryLower,
        storageOnlyMatched
    );

    const sharedParsed = (typeof window.parseSharedStorageData === 'function')
        ? window.parseSharedStorageData(rawData['DBST_C'] || '')
        : { unlocked: 24, slots: Array(48).fill(null) };
    const sharedLastWho = rawData['DBST_C_W'] || '';
    const sharedRes = renderStorageSlotsGridHtml(
        sharedParsed.slots,
        sharedParsed.unlocked,
        '공용창고',
        sharedLastWho,
        queryLower,
        storageOnlyMatched
    );

    if (countEl) {
        countEl.textContent = queryLower
            ? `캐릭터 창고 ${totalCharMatches}칸 · 공용창고 ${sharedRes.matchCount}칸`
            : '';
    }

    const activeHeroIcon = typeof getHeroIconHtml === 'function'
        ? getHeroIconHtml(activeSlot.name, activeSlot.slotNum, 32)
        : '';

    container.innerHTML = `
        <div class="storage-layout">
            <aside class="storage-hero-sidebar" title="캐릭터를 선택해 창고1·창고2를 확인하세요">
                <div class="storage-sidebar-title">캐릭터 선택</div>
                <div class="storage-hero-list">${heroButtonsHtml}</div>
            </aside>
            <div class="storage-panels-grid">
                <div class="storage-panel">
                    <div class="storage-panel-header">
                        <div class="storage-panel-title-wrap">
                            ${activeHeroIcon}
                            <div>
                                <div class="storage-panel-title">${activeSlot.name} 개인 창고</div>
                                <div class="storage-panel-sub">캐릭터별 보관함 (${charRes.usedCount} / ${activeSlot.parsed.unlocked}칸)</div>
                            </div>
                        </div>
                        <div class="storage-subtabs">
                            <button type="button" class="storage-subtab-btn ${selectedCharStorageSubTab === 1 ? 'active' : ''}" onclick="switchCharStorageSubTab(1)">창고 1 <b>${activeSlot.cnt1}</b></button>
                            <button type="button" class="storage-subtab-btn ${selectedCharStorageSubTab === 2 ? 'active' : ''}" onclick="switchCharStorageSubTab(2)">창고 2 <b>${activeSlot.cnt2}</b></button>
                        </div>
                    </div>
                    <div class="inv-grid storage-grid-6">${charRes.cellsHtml}</div>
                </div>
                <div class="storage-panel storage-panel-shared">
                    <div class="storage-panel-header">
                        <div class="storage-panel-title-wrap">
                            <span class="storage-shared-icon">📦</span>
                            <div>
                                <div class="storage-panel-title">공용 (계정 공용창고)</div>
                                <div class="storage-panel-sub">${sharedLastWho ? `최근 저장: ${sharedLastWho} · ` : ''}${sharedRes.usedCount} / ${sharedParsed.unlocked}칸</div>
                            </div>
                        </div>
                        <span class="storage-shared-pill">전 캐릭터 공유</span>
                    </div>
                    <div class="inv-grid storage-grid-6">${sharedRes.cellsHtml}</div>
                </div>
            </div>
        </div>
    `;
}

window.renderStorageTab = renderStorageTab;
window.selectStorageHero = selectStorageHero;
window.switchCharStorageSubTab = switchCharStorageSubTab;
window.onStorageSearchInput = onStorageSearchInput;
window.clearStorageSearch = clearStorageSearch;
window.toggleStorageOnlyMatched = toggleStorageOnlyMatched;
