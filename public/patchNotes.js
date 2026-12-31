/**
 * Dragonball RPG Manager - Patch Notes & Version System
 * 
 * [패치 업데이트 방법]
 * 새로운 패치를 진행할 때마다 아래 PATCH_NOTES 배열의 맨 위에 새 버전 객체를 추가하세요.
 * 상단 버전 표시 배지와 패치노트 모달에 자동으로 최신 버전 및 변경 사항이 반영됩니다.
 */

const PATCH_NOTES = [
    {
        version: "v1.8.5",
        date: "2026-12-31",
        title: "유저랭킹 1~50위 전수 대조를 통한 배낭·창고 아이템 422종 대규모 매핑 업데이트",
        isLatest: true,
        changes: [
            { type: "feat", text: "유저랭킹 1~50위 데이터를 전수 검증하여 배낭현황(ITEM_MAPPING) 누락 161종 추가 및 오매핑 27종 교정" },
            { type: "feat", text: "창고·공용창고(SHARED_CODE_NAMES) 4자리 코드 233종 신규 추가 및 오매핑 1종(I1AR: 초사이어인4 - 브로리[조각]) 교정으로 총 352종 완벽 매핑" }
        ]
    },
    {
        version: "v1.8.4",
        date: "2026-12-31",
        title: "공용창고 탭 아이템 실시간 검색 및 일치 캐릭터 자동 하이라이트 기능 추가",
        isLatest: true,
        changes: [
            { type: "feat", text: "공용창고 상단에 실시간 아이템 검색창(이름·코드 동시 검색) 및 '-검색 아이템만 보기' 필터 추가" },
            { type: "improve", text: "검색 시 모든 캐릭터의 창고1·창고2와 계정 공용창고(DBST_C)를 동시에 탐색하여 일치하는 캐릭터와 슬롯을 강조 표시하고 자동 포커스" }
        ]
    },
    {
        version: "v1.8.3",
        date: "2026-12-30",
        title: "배낭현황(ITEM_MAPPING) 62종 및 창고/공용창고 20종 전수 대조·교정",
        isLatest: true,
        changes: [
            { type: "fix", text: "Horus·1m60cm·jhlee6470·wtrtat 데이터를 기준으로 배낭현황 오매핑 39종 교정(시간의 보석, 사오공의 가방[유물], 각성책:부르마/라데츠, 탐험일지-닥터 위로 등) 및 신규/누락 23종(각성책:케일, 진 · 마인 21호[조각], 슈퍼 베이비[조각] 등) 추가" },
            { type: "fix", text: "창고·공용창고 4자리 코드 오매핑 1종(I1HI: 오룡의 쪽지[Event]) 교정 및 신규 19종(신룡의 비전서 5종, 브로리의 분노Lv2·Lv3/슬픔/재능, 오천크스·야무반·케일·진 마인 21호·슈퍼 베이비·인조인간 슈퍼 17호·비델 조각 등) 추가" }
        ]
    },
    {
        version: "v1.8.2",
        date: "2026-12-30",
        title: "공용창고 캐릭터 목록 5열 배치 및 신규 캐릭터(67~70번) 소유 시 자동 표시",
        isLatest: true,
        changes: [
            { type: "improve", text: "공용창고 탭 좌측 캐릭터 선택 목록을 2열에서 5열 그리드로 확장하여 한눈에 더 많은 캐릭터를 선택할 수 있도록 개선" },
            { type: "fix", text: "신규 캐릭터(67:보자크, 68:인조인간 21호, 69:랭커 케일, 70:케일(약해진) 등)를 소유한 경우 공용창고 캐릭터 목록에 자동 표시되도록 슬롯 범위 확장" }
        ]
    },
    {
        version: "v1.8.1",
        date: "2026-12-30",
        title: "창고 및 공용창고 아이템 코드 100종 대량 매핑 업데이트",
        isLatest: true,
        changes: [
            { type: "feat", text: "캐릭터 창고(DBST_*) 및 공용창고(DBST_C)에 보관되는 드래곤볼, 각성책, 물약, 소환장치, 우주선, 캐릭터 조각, 저스티스 장비 등 총 100종 아이템 이름 매핑 완료" }
        ]
    },
    {
        version: "v1.8.0",
        date: "2026-12-30",
        title: "메뉴바 '공용창고' 전용 탭 신설 (캐릭터별 창고1·창고2 + 계정 공용창고 나란히 보기)",
        isLatest: true,
        changes: [
            { type: "feat", text: "배낭현황 오른쪽에 '공용창고' 메뉴 탭을 추가하고, 왼쪽 캐릭터 아이콘 선택 + 오른쪽 캐릭터별 창고1/창고2 + 그 옆 계정 공용창고(DBST_C)를 한눈에 볼 수 있도록 구성" },
            { type: "improve", text: "기존 프레임장비 내부에 있던 공용창고 탭을 분리하여 전용 탭에서 편리하게 조회 가능" }
        ]
    },
    {
        version: "v1.7.9",
        date: "2026-12-30",
        title: "공용창고(DBST_C) 아이템 이름 매핑 19종 정밀 반영",
        isLatest: true,
        changes: [
            { type: "fix", text: "공용창고 코드 15종 신규 매핑(자연의 물약Lv2, 폐허의 물약, 숲의 물약, 그림자 물약, 모험의 물약, 약탈꾼의 물약, 벌크업 무천도사/골든 프리저/오지터/사오공 조각, 전신 트레이닝MAX 스킬북, 명절 선물세트, 기념 주화 등) 및 기존 오매핑 3종(21호의 캔디, 단풍잎[Event], 알 수 없는 캐릭터[조각]) 교정" }
        ]
    },
    {
        version: "v1.7.8",
        date: "2026-11-30",
        title: "포인트 변동 내역 호버 팝오버 잘림 현상 수정 (전역 고정 레이어 적용)",
        isLatest: true,
        changes: [
            { type: "fix", text: "기여점수·엔젤포인트·시즌포인트·랭킹포인트 호버 팝오버가 상단 프로필 박스 영역에 의해 잘리던 문제를 body 기준 fixed 위치 계산으로 수정" }
        ]
    },
    {
        version: "v1.7.7",
        date: "2026-11-30",
        title: "GitHub Gist 공용 DB 연동 지원 (배포 서버 재시작 시에도 포인트·올마스터 이력 영구 보존)",
        isLatest: true,
        changes: [
            { type: "feat", text: "GITHUB_TOKEN 및 GITHUB_GIST_ID 환경변수 설정 시 모든 사용자가 동일한 포인트 변동·올마스터 이력을 공유·영구 보관할 수 있도록 Gist 자동 동기화 연동" }
        ]
    },
    {
        version: "v1.7.6",
        date: "2026-11-30",
        title: "시즌/랭킹/엔젤/기여포인트 버전별 누적 및 변동 내역 호버 툴팁 추가 & 멀티조회 오류 수정",
        isLatest: true,
        changes: [
            { type: "feat", text: "개인조회 및 멀티조회의 기여점수·엔젤포인트·시즌포인트·랭킹포인트에 마우스를 올리면 맵 버전별 누적 기록과 최근 변동 내역(+증감)을 확인 가능" },
            { type: "fix", text: "멀티조회 renderPanel 내부의 미정의 변수(result) 참조 오류를 수정하여 정상 조회되도록 복구" }
        ]
    },
    {
        version: "v1.7.5",
        date: "2026-11-29",
        title: "전캐릭터 올맥스 달성 시에만 '올마스터' 배지 표시되도록 기준 확정",
        isLatest: true,
        changes: [
            { type: "improve", text: "일부 캐릭터 달성 시에는 배지를 표시하지 않고, 해당 맵 버전의 전캐릭터 올맥스를 달성한 경우에만 메인 아이디 하단 및 랭킹에 '올마스터' 배지 표시" },
            { type: "improve", text: "신버전 출시 시 전캐릭터 올맥스 기준이 신버전으로 갱신되며, 마우스 호버 시 달성한 맵 버전 이력 툴팁 제공" }
        ]
    },
    {
        version: "v1.7.4",
        date: "2026-11-29",
        title: "맵 버전별 올맥스 달성 배지 시스템 추가 (메인 아이디 하단 신버전 기준 갱신 + 랭킹/툴팁 버전 표기)",
        isLatest: true,
        changes: [
            { type: "feat", text: "개인조회 및 멀티조회 메인 아이디 아래에 신버전 기준 올맥스 배지 및 달성 맵 버전별 배지(V20, V21 등) 표시" },
            { type: "feat", text: "배지에 마우스를 올리면 어느 맵 버전에서 달성했는지(달성 캐릭터 수 포함) 상세 툴팁 제공" },
            { type: "improve", text: "신버전 출시 시(SEASON_TITLE_VER/최대 모험진행도 기반) 메인 아이디 밑 올맥스 배지가 자동으로 신버전 기준으로 갱신되며, 랭킹 표에도 버전별 달성 배지 연동" }
        ]
    },
    {
        version: "v1.7.3",
        date: "2026-11-29",
        title: "실제 각성책(1~69번) 순서 정밀 매핑 및 퓨전 각성(오지터/사오공/오천크스/야무반) 별도 배지 표시",
        isLatest: true,
        changes: [
            { type: "fix", text: "PDATA1 1~69번 각성책 실제 순서대로 전체 캐릭터 슬롯 재매핑 완료 (32~69번 구간 오류 완전 해소)" },
            { type: "feat", text: "퓨전 각성 4종(오지터: 손오공/베지터, 사오공: 사탄, 오천크스: 손오천/트랭크스(어린), 야무반: 야무치/천진반)을 해당 캐릭터 카드에 별도 배지로 분리 표시" }
        ]
    },
    {
        version: "v1.7.2",
        date: "2026-11-28",
        title: "전 캐릭터 각성(1~66번) 전체 슬롯 매핑, 모험 최대 진행도 동적 인식 및 프레임장비 UI/도감 대폭 개선",
        isLatest: true,
        changes: [
            { type: "fix", text: "PDATA1 기반 각성 레벨 매핑을 32개에서 전체 66개 캐릭터 슬롯으로 확장하여 누락되던 각성 수치 정상 표시 (구버전 세이브 브로리 47번 폴백 포함)" },
            { type: "fix", text: "모험 진행도 완료 별표 기준을 고정값이 아닌 최신 버전의 마지막 스테이지(예: 25,000) 기준으로 동적 인식하도록 개선" },
            { type: "feat", text: "캐릭터별 정예장비 도감 Lv 수치 표시 및 프레임장비 백서(별 등급 색상 시스템, 부위·아이템별 옵션 수치표 및 종결 추천 옵션) 탑재" },
            { type: "improve", text: "프레임장비 탭 캐릭터 아이콘 영역 확장 및 장비 아이콘 2배 확대, 장비·배낭현황 별 표시 위치 오류 수정" }
        ]
    },
    {
        version: "v1.6.5",
        date: "2026-11-08",
        title: "멀티조회 5대 정렬 기능 탑재, 개인조회 전 컬럼 헤더 고정(Sticky) 통일 및 상단 여백 컴팩트 최적화",
        isLatest: true,
        changes: [
            { type: "feat", text: "멀티조회 상단 탭바에 5대 정렬(저장순, 모험, 레벨, 투력, 극한 낮은순/높은순 토글) 기능 탑재 (모든 유저 패널 카드 일괄 실시간 정렬)" },
            { type: "feat", text: "개인조회 장비현황 탭에도 기본현황과 동일한 5대 정렬 버튼 및 양방향 동기화 연동" },
            { type: "improve", text: "개인조회 모든 컬럼 헤더(세부, 장비, 헬레이드, 드래곤볼, 물약, 기타, 링크, 랭킹, 프레임장비)를 상단 고정(Sticky) 스타일로 통일" },
            { type: "improve", text: "상단 메뉴 및 컨테이너 위아래 여백을 대폭 축소하여 한눈에 들어오는 컴팩트 레이아웃 최적화" }
        ]
    },
    {
        version: "v1.6.4",
        date: "2026-11-08",
        title: "개인조회 기본현황 5대 정렬 기능, 상단 고정 헤더, 여백 최적화 및 배낭 인라인 검색창 적용",
        isLatest: true,
        changes: [
            { type: "feat", text: "개인조회 기본현황 헤더 우측 5대 정렬 기능 지원 (기본: 저장순 / 모험, 레벨, 투력, 극한 낮은순 및 클릭 시 높은순 토글)" },
            { type: "improve", text: "시안색 컬럼 헤더 상단 고정(Sticky) 및 백드롭 블러 적용으로 스크롤 중에도 가독성 극대화" },
            { type: "improve", text: "메뉴 탭과 하단 기본현황 간 불필요하게 넓었던 여백 대폭 축소" },
            { type: "improve", text: "개인조회 배낭현황 검색창을 2줄 형태에서 컴팩트한 1줄 인라인 구조로 최적화" }
        ]
    },
    {
        version: "v1.6.3",
        date: "2026-11-08",
        title: "개인조회 캐릭터 아이콘 상세 팝업 연동 및 멀티 배낭 인라인 원라인 검색창 최적화",
        isLatest: true,
        changes: [
            { type: "feat", text: "개인조회 캐릭터 아이콘 클릭 시 기본현황 및 장비현황을 즉시 확인할 수 있는 상세 팝업 모달 지원 (팝업 내 기본/장비 원클릭 탭 전환 지원)" },
            { type: "feat", text: "모바일 뷰 카드 헤더 아이콘 클릭 시에도 동일한 캐릭터 상세 팝업 연동" },
            { type: "feat", text: "멀티조회 배낭현황 탭에 전체 유저 배낭 아이템 실시간 검색창, 초기화 버튼 및 '-검색 아이템만 보기' 필터링 기능 추가" },
            { type: "improve", text: "멀티 배낭 검색 시 검색된 아이템 네온 하이라이트 및 일치 개수(아이템 수, 유저 수, 캐릭터 수) 실시간 집계 표시" }
        ]
    },
    {
        version: "v1.6.1",
        date: "2026-11-07",
        title: "6대 마스터 단계별 별(★) 뱃지 및 상세 툴팁, 멀티 캐릭터 팝업 연동 및 개인조회 정상화",
        isLatest: false,
        changes: [
            { type: "feat", text: "6대 마스터(레벨, 모험, 투력, 영웅스텟, 극한, 성급) 달성도에 따른 단계별 별 뱃지(★ 1성 ~ ★★★★★ 5성 및 올맥스) 표시 및 테두리 태그 지원" },
            { type: "feat", text: "마스터 별 태그 마우스 오버 시 완료 및 미완료 조건을 즉시 확인할 수 있는 상세 말풍선 툴팁 추가" },
            { type: "feat", text: "멀티 대시보드 캐릭터 아이콘 클릭 시 기본현황 상세 팝업 바로보기 지원 및 ESC 닫기 최적화" },
            { type: "fix", text: "개인조회 자바스크립트 변수 중복 선언 구문 오류(SyntaxError) 수정으로 검색 및 탭 클릭 반응 불가 현상 해결" },
            { type: "improve", text: "모바일 뷰 미접속 뱃지 간소화(미접 표기) 및 UI 가독성 개선" }
        ]
    },
    {
        version: "v1.6.0",
        date: "2026-11-04",
        title: "영웅 고화질 아이콘 2배율 확대, 랭킹 검색 강조, 배낭 검색 및 프레임 장비 워커 DB 연동",
        isLatest: false,
        changes: [
            { type: "feat", text: "66개 영웅 고화질 원본 아이콘 크롭 및 개인조회 2배율(52px) 확대, 멀티/링크/프레임 탭 아이콘 동기화" },
            { type: "feat", text: "랭킹 조회 시 검색한 아이디 행 네온 테두리 강조 및 '내 순위' 뱃지 표시 (1m60cm 고정 테두리 제거)" },
            { type: "feat", text: "배낭현황 탭 아이템 실시간 검색창 및 '-검색 아이템만 보기' 필터링 지원" },
            { type: "feat", text: "프레임 장비 워커 공식 DB 연동: 97종 전체 장비, 세트 효과, 고해상도 아이콘 및 전설 등급 프레임 연동" },
            { type: "fix", text: "프레임 장비 장착/해제 팝업 제거 및 아이디별 독립 조회(프리셋 오버랩 방지) 정상화" }
        ]
    },
    {
        version: "v1.5.9",
        date: "2026-10-31",
        title: "각성 캐릭터 매핑 정상화 및 신규 각성 캐릭터 연동",
        isLatest: false,
        changes: [
            { type: "fix", text: "부르마(Slot 27) 각성레벨 101 표출 오류 수정 (정상 50레벨 매핑 반영)" },
            { type: "fix", text: "기뉴(Slot 14, 50레벨), 야콩(Slot 28, 200레벨) 각성 매핑 밀림 현상 정상화" },
            { type: "feat", text: "브로리(약해진 Slot 54 / 전설 Slot 47) 각성 200레벨 매핑 추가" },
            { type: "feat", text: "신규 각성책 4종(데브라 Slot 29, 바비디 Slot 30, 우부 Slot 41, 블랙오공 Slot 65) 슬롯 매핑 추가" }
        ]
    },
    {
        version: "v1.5.8",
        date: "2026-10-28",
        title: "모바일 화면 메뉴 탭 가로 스크롤 및 프레임 장비 반응형 최적화",
        changes: [
            { type: "fix", text: "모바일 터치 시 전체 UI 좌우 밀림/흔들림 방지 (overflow-x: hidden 최적화)" },
            { type: "feat", text: "모바일 메뉴 탭 가로 스크롤 및 탭 선택 시 중앙 자동 스크롤(scrollIntoView) 지원" },
            { type: "improve", text: "프레임 장비 화면 모바일 세로 스택 레이아웃 최적화 및 28px 인벤토리 그리드 지원" }
        ]
    },
    {
        version: "v1.5.7",
        date: "2026-10-25",
        title: "프레임 장비 천하제일 챔피언 벨트(1X) 및 신규 아이템 13종 추가",
        changes: [
            { type: "feat", text: "프레임 장비 1X 슬롯(천하제일 챔피언 벨트) 등록 및 전용 48x48 아이콘 추가" },
            { type: "feat", text: "신규 아이템 13종(각성책 3종, 키드부우 칭호/소모품, 보라색 유물 장비 등) 등록" }
        ]
    },
    {
        version: "v1.5.0",
        date: "2026-10-25",
        title: "개인 조회 프레임 장비 시스템 통합 및 신규 아이템 12종 업데이트",
        changes: [
            { type: "feat", text: "개인 조회 대시보드에 '프레임장비' 탭 추가: 16개 부위 장착 슬롯, 인벤토리/보관함 및 실시간 장착/해제 인터랙션 지원" },
            { type: "feat", text: "프레임 세트 효과 실시간 계산 및 세트 보너스 바(천하제일 무도가, 거북선인, 크리링의 기원, 융합의 힘 등) 표출" },
            { type: "feat", text: "신규 아이템 12종 매핑 추가 (21호의 캔디, 숲의 물약, 베이비 Lv3 유물 시리즈, 각성 조각 6종 등)" },
            { type: "fix", text: "메인 대시보드 유저 조회 시 비동기 2중 호출 및 카드 중복 노출 현상 방어 토큰(fetchId) 적용" },
            { type: "improve", text: "프레임 장비 UI 메인 보라색 테마 일원화 및 34px 컴팩트 인벤토리 그리드, 마우스오버 툴팁 최적화" }
        ]
    },
    {
        version: "v1.4.9",
        date: "2026-10-24",
        title: "멀티 대시보드 스페셜 카드 축소/잘림 현상 수정 (Flex Shrink 방지 및 일러스트 정상 노출)",
        
        changes: [
            { type: "fix", text: "멀티 조회 화면(.cards-scroll)에서 overflow: hidden이 적용된 스페셜 캐릭터 카드(손오공 로제, 베지터 듀얼, SSGSS, 브로리 레전드 등)가 Flexbox의 flex-shrink에 의해 세로 높이가 35px로 강제 축소되어 일러스트 및 스탯이 잘리던 현상 해결" },
            { type: "improve", text: ".char-card, .equip-card 및 스페셜 카드 전반에 flex-shrink: 0 !important 및 최소 높이 안정화 적용하여 카드 원본 높이와 일러스트 배경이 정상적으로 온전하게 표시되도록 개선" },
            { type: "improve", text: "스페셜 카드의 자식 요소(char-card[class*=\"special-card-\"] > *) z-index 계층 보정으로 텍스트 및 일러스트 간 가독성 확보" }
        ]
    },
    {
        version: "v1.4.8",
        date: "2026-10-23",
        title: "1m60cm V20 올맥스 달성 훈장 표기 및 RPG 최신 V21 버전 메인 표시",
        changes: [
            { type: "feat", text: "1m60cm 유저 V20 전캐릭 올맥스 달성 훈장 표기: 👑 [V20] ALL-MAX MASTER 프로필 배지, [V20] 랭킹 칭호, V20 전용 테마 뱃지 적용" },
            { type: "feat", text: "상단 메인 로고 영역에 현재 플레이 중인 최신 드래곤볼 RPG 맵 버전(RPG V21) 인디케이터 배지 신설" },
            { type: "improve", text: "개인 조회 및 멀티 대시보드 양쪽에 게임 맵 버전(V21)과 웹 뷰어 패치 버전(v1.4.8)을 독립 분리 표시" }
        ]
    },
    {
        version: "v1.4.7",
        date: "2026-10-23",
        title: "캐릭터 고유 슬롯 분리, 신규 모험 진행도(2.5만) 및 최고 투력 70만 상향 반영",
        changes: [
            { type: "fix", text: "유사 캐릭터 고유 슬롯 분리 및 중복 매칭 오류 해결 (어린손오반(16) vs 손오반(32), 베지터(9) vs 킹 베지터(63), 쿠우라(38) vs 메탈 쿠우라(62), 손오공(1) vs 블랙 오공(65))" },
            { type: "improve", text: "로그 영웅 표시명 및 슬롯 매칭 알고리즘 고도화 (정밀 우선순위 매칭 및 캐시 오염 검증/자동 교정)" },
            { type: "feat", text: "신규 모험 진행도 단계 확장 (21001 ~ 25000+): 숲의 물약, 늑대인간왕, 모험가 길드 접수원-모험 의뢰, 도도리아, 자봉, 자봉-변신, 굴드, 리쿰, 버터, 지스, 캡틴 기뉴, 프리저-3단계, 프리저-완성체 풀파워 추가" },
            { type: "feat", text: "최고 전투력(CP) 만스텟 기준 700,000(70만) 상향 적용: 카드/모바일/멀티 뷰 황금 이펙트 및 올맥스 판정 갱신" }
        ]
    },
    {
        version: "v1.4.6",
        date: "2026-10-23",
        title: "신규 캐릭터 5종(62~66) 추가 및 M16 신규 세이브 포맷 디코딩 지원",
        changes: [
            { type: "feat", text: "신규 영웅 5종 추가: 메탈 쿠우라(62), 킹 베지터(63), 로드 슬러그(64), 블랙 오공(65), 자마스(66)" },
            { type: "fix", text: "신규 캐릭터 세이브 코드(평문 쉼표 포맷) 디코딩 지원으로 신규 영웅 카드 미표시 문제 해결" },
            { type: "feat", text: "링크 데이터(LINK_62 ~ LINK_66) 및 캐릭터 상세/멀티 대시보드 연동 지원" },
            { type: "improve", text: "영웅 별칭 및 호환 그룹 매핑(자마스/자미스, 메탈쿠우라, 킹베지터, 로드슬러그, 블랙오공) 추가" }
        ]
    },
    {
        version: "v1.4.4",
        date: "2026-10-22",
        title: "jyh10 유저 합체 자마스(ZAMASU) 상단 프로필 헤더 와이드 테마 적용",
        changes: [
            { type: "feat", text: "jyh10 조회 시 상단 프로필 헤더 합체 자마스(신광환 & 멸망의 도시) 파노라마 와이드 일러스트 배너 적용" },
            { type: "feat", text: "신의 기운(신성 퍼플 & 천상 골드) 아우라 맥동 애니메이션 및 👑 ZAMASU 배지 부착" },
            { type: "improve", text: "초광폭(2048px 고해상도) 파노라마 비율 최적화 및 2중 다크 비네팅으로 스탯 가독성 확보" }
        ]
    },
    {
        version: "v1.4.3",
        date: "2026-10-22",
        title: "1m60cm 유저 전캐릭 올맥스(ALL-MAX) 명예의 전당 테마 & 랭킹 하이라이트",
        changes: [
            { type: "feat", text: "1m60cm 조회 시 상단 프로필 헤더 3인 성운 일러스트 배너 & 👑 ALL-MAX MASTER 배지 적용" },
            { type: "feat", text: "브로리(폭주 에메랄드 그린/LEGEND), 손오공(로제 블레이드/BLADE), 베지터(에네르기파 격돌/CLASH) 전용 테마 카드 탑재" },
            { type: "feat", text: "랭킹 게시판 내 1m60cm 전용 골드 하이라이트 행, 미니 프로필 원형 아이콘 및 👑 전캐릭 올맥스 칭호 배지 추가" },
            { type: "improve", text: "일러스트 배경 위 텍스트 가독성을 위한 이중 다크 비네팅 그라데이션 및 텍스트 섀도우 최적화" }
        ]
    },
    {
        version: "v1.4.2",
        date: "2026-10-22",
        title: "goodwin 유저 손오공(로제) & 베지터(듀얼) 스페셜 카드 테마 적용",
        changes: [
            { type: "feat", text: "goodwin 조회 시 손오공(초사이어인 로제) & 베지터(갓&블루 듀얼) 전용 배경 일러스트 탑재" },
            { type: "feat", text: "손오공 전용 'ROSE' 뱃지 및 베지터 전용 'DUAL' 뱃지 추가" },
            { type: "style", text: "로제 핑크 네온 아우라 및 갓&블루 투톤 듀얼 아우라 맥동 애니메이션 적용" }
        ]
    },
    {
        version: "v1.4.1",
        date: "2026-10-22",
        title: "Cloudflare 고속 프록시 연동 및 Horus 손오공 스페셜 카드 테마 적용",
        changes: [
            { type: "feat", text: "Horus 유저 손오공 캐릭터 전용 초사이어인 블루 일러스트 배경 & 아우라 테마 탑재" },
            { type: "improve", text: "일러스트 배경 위에서도 모든 스탯/장비/글자가 선명하게 읽히도록 다크 비네팅 & 텍스트 섀도우 강화" },
            { type: "feat", text: "Cloudflare Workers 글로벌 에지 프록시 & 캐시 연동으로 반복 및 멀티 조회 10배 가속" }
        ]
    },
    {
        version: "v1.4.0",
        date: "2026-10-20",
        title: "전체 영웅 캐릭터 고화질 아이콘 시스템 적용",
        changes: [
            { type: "feat", text: "61종 전체 영웅 고화질 일러스트 아이콘 추출 및 HD 리샘플링 적용" },
            { type: "feat", text: "개인 조회 및 멀티 대시보드 캐릭터 이름 및 친구 이름 옆에 고화질 아이콘 표시" },
            { type: "style", text: "아이콘 마우스 오버 시 입체 확대 및 네온 글로우 이펙트 적용" }
        ]
    },
    {
        version: "v1.3.0",
        date: "2026-10-14",
        title: "버전 표시 & 패치노트 시스템 도입 및 GA4 통계 연동",
        changes: [
            { type: "feat", text: "상단 헤더에 실시간 패치 버전 표시 배지 및 클릭 가능한 패치노트 모달 추가" },
            { type: "feat", text: "Google Analytics 4 (GA4) 분리 연동 (개인 조회 / 멀티 조회 별도 통계 수집)" },
            { type: "improve", text: "패치 진행 시마다 최신 버전 번호와 업데이트 내역이 자동 갱신되는 통합 패치 관리 모듈 구축" }
        ]
    },
    {
        version: "v1.2.1",
        date: "2026-09-22",
        title: "Render 서버 안정성 강화 및 캐시 독립 분리",
        changes: [
            { type: "fix", text: "Render Worker Timeout 문제 해결 (Procfile 120초 타임아웃 및 GetLog 루프 최적화)" },
            { type: "fix", text: "GetLog 타임아웃 시에도 캐시된 친구 이름과 각성명이 보존되도록 독립 try 블록 분리" },
            { type: "fix", text: "개인 조회 시 간헐적으로 조회가 멈추던 스크립트 예외 오류 복구" }
        ]
    },
    {
        version: "v1.2.0",
        date: "2026-09-22",
        title: "영웅 데이터 보정 및 외부 링크/스타일 개선",
        changes: [
            { type: "feat", text: "상단 헤더에 DRR 네이버 공식 카페 및 M16 툴 바로가기 링크 버튼 추가" },
            { type: "fix", text: "자붕 → 자봉 오타 전면 수정 및 타피온/용사/힐데건/환상의용사 별칭 및 각성 매핑 지원" },
            { type: "improve", text: "친구 캐릭터 이름 시인성을 높이기 위해 네온 민트 그린(#00FF9D) 컬러 적용" }
        ]
    },
    {
        version: "v1.1.0",
        date: "2026-09-22",
        title: "친구/각성 영구 캐시 시스템 및 아이템 추가",
        changes: [
            { type: "feat", text: "friend_cache.json 영구 캐시 도입으로 과거 플레이 캐릭터도 친구 이름 및 각성명 영구 유지" },
            { type: "feat", text: "신규 아이템 및 칭호 6종 데이터 추가 (562, 587, 588, 685, 701, 703)" },
            { type: "fix", text: "손오공(1번 슬롯)과 유린 간 캐릭터 오매핑 현상 수정" }
        ]
    },
    {
        version: "v1.0.0",
        date: "2026-07-19",
        title: "Dragonball Manager 공식 오픈",
        changes: [
            { type: "feat", text: "M16 전적 기반 드래곤볼 RPG 캐릭터 스탯/장비/가방 실시간 개인 조회 기능 오픈" },
            { type: "feat", text: "최대 4인 동시 파티 비교 및 올맥스(ALL MAX) 달성 등급 판정 멀티 대시보드 지원" },
            { type: "feat", text: "장비 도감 및 세트/아이템 상세 툴팁 팝업 지원" }
        ]
    }
];

// ─── UI Styles Injection ───
function injectPatchNotesStyles() {
    if (document.getElementById('patch-notes-styles')) return;

    const style = document.createElement('style');
    style.id = 'patch-notes-styles';
    style.textContent = `
        /* Patch Version Badge */
        .patch-version-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 4px 11px;
            border-radius: 999px;
            background: rgba(0, 229, 255, 0.08);
            border: 1px solid rgba(0, 229, 255, 0.35);
            color: #00e5ff;
            font-family: 'Outfit', 'Noto Sans KR', sans-serif;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.3px;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            user-select: none;
            white-space: nowrap;
            box-shadow: 0 0 10px rgba(0, 229, 255, 0.12);
            flex-shrink: 0;
        }

        .patch-version-btn:hover {
            background: rgba(0, 229, 255, 0.2);
            border-color: #00e5ff;
            box-shadow: 0 0 16px rgba(0, 229, 255, 0.45);
            transform: translateY(-1px);
            color: #ffffff;
        }

        .patch-version-btn .patch-pulse-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background-color: #00ff66;
            box-shadow: 0 0 8px #00ff66;
            animation: patchPulse 1.8s infinite ease-in-out;
            flex-shrink: 0;
        }

        @keyframes patchPulse {
            0% { transform: scale(0.9); opacity: 0.7; box-shadow: 0 0 4px #00ff66; }
            50% { transform: scale(1.3); opacity: 1; box-shadow: 0 0 12px #00ff66; }
            100% { transform: scale(0.9); opacity: 0.7; box-shadow: 0 0 4px #00ff66; }
        }

        .patch-version-btn .patch-text-label {
            font-size: 0.72rem;
            color: rgba(240, 235, 247, 0.75);
            font-weight: 500;
            margin-left: 2px;
            padding-left: 6px;
            border-left: 1px solid rgba(0, 229, 255, 0.25);
        }

        .patch-version-btn:hover .patch-text-label {
            color: #ffffff;
        }

        /* Modal Overlay */
        .patch-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(8, 4, 18, 0.78);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.25s ease, visibility 0.25s ease;
            padding: 16px;
            box-sizing: border-box;
        }

        .patch-modal-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        /* Modal Container */
        .patch-modal-container {
            background: linear-gradient(145deg, #160d2a, #0e071c);
            border: 1px solid rgba(192, 132, 252, 0.35);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(192, 132, 252, 0.2);
            border-radius: 16px;
            width: 100%;
            max-width: 680px;
            max-height: 84vh;
            display: flex;
            flex-direction: column;
            transform: scale(0.92) translateY(10px);
            transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
            overflow: hidden;
            color: #f0ebf7;
            font-family: 'Noto Sans KR', sans-serif;
        }

        .patch-modal-overlay.active .patch-modal-container {
            transform: scale(1) translateY(0);
        }

        /* Modal Header */
        .patch-modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 18px 24px;
            background: rgba(22, 13, 38, 0.9);
            border-bottom: 1px solid rgba(192, 132, 252, 0.2);
        }

        .patch-modal-title-wrap {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .patch-modal-title {
            margin: 0;
            font-size: 1.15rem;
            font-weight: 800;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .patch-modal-title svg {
            color: #00e5ff;
        }

        .patch-modal-latest-badge {
            background: linear-gradient(135deg, #00e5ff, #0088ff);
            color: #07040f;
            font-size: 0.72rem;
            font-weight: 900;
            padding: 2px 8px;
            border-radius: 6px;
            letter-spacing: 0.5px;
        }

        .patch-modal-close {
            background: transparent;
            border: none;
            color: #9589b2;
            cursor: pointer;
            padding: 6px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }

        .patch-modal-close:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.1);
            transform: rotate(90deg);
        }

        /* Modal Body */
        .patch-modal-body {
            padding: 20px 24px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 20px;
            scrollbar-width: thin;
            scrollbar-color: rgba(192, 132, 252, 0.4) transparent;
        }

        .patch-modal-body::-webkit-scrollbar {
            width: 6px;
        }
        .patch-modal-body::-webkit-scrollbar-thumb {
            background: rgba(192, 132, 252, 0.35);
            border-radius: 4px;
        }
        .patch-modal-body::-webkit-scrollbar-track {
            background: transparent;
        }

        /* Timeline Patch Item */
        .patch-item {
            position: relative;
            background: rgba(14, 9, 22, 0.75);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 12px;
            padding: 18px 20px;
            transition: all 0.2s;
        }

        .patch-item.is-latest {
            border-color: rgba(0, 229, 255, 0.4);
            background: linear-gradient(180deg, rgba(0, 229, 255, 0.06), rgba(14, 9, 22, 0.85));
            box-shadow: 0 4px 20px rgba(0, 229, 255, 0.08);
        }

        .patch-item-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 8px;
            flex-wrap: wrap;
            gap: 8px;
        }

        .patch-item-version-group {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .patch-item-version {
            font-family: 'Outfit', sans-serif;
            font-size: 1.15rem;
            font-weight: 800;
            color: #00e5ff;
        }

        .patch-item.is-latest .patch-item-version {
            color: #00ffaa;
            text-shadow: 0 0 10px rgba(0, 255, 170, 0.4);
        }

        .patch-item-date {
            font-size: 0.8rem;
            color: #8c82a5;
        }

        .patch-item-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: #f5f2fa;
            margin: 0 0 12px 0;
            line-height: 1.4;
        }

        .patch-item-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .patch-change-row {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 0.86rem;
            line-height: 1.5;
            color: #d8cfe5;
        }

        .patch-tag {
            font-size: 0.7rem;
            font-weight: 800;
            padding: 1px 7px;
            border-radius: 4px;
            text-transform: uppercase;
            flex-shrink: 0;
            margin-top: 2px;
            letter-spacing: 0.3px;
        }

        .patch-tag.feat {
            background: rgba(0, 255, 102, 0.15);
            color: #00ff66;
            border: 1px solid rgba(0, 255, 102, 0.35);
        }

        .patch-tag.fix {
            background: rgba(255, 77, 106, 0.15);
            color: #ff4d6a;
            border: 1px solid rgba(255, 77, 106, 0.35);
        }

        .patch-tag.improve {
            background: rgba(0, 180, 255, 0.15);
            color: #00b4ff;
            border: 1px solid rgba(0, 180, 255, 0.35);
        }

        .patch-tag.style {
            background: rgba(192, 132, 252, 0.15);
            color: #c084fc;
            border: 1px solid rgba(192, 132, 252, 0.35);
        }

        .patch-tag.notice {
            background: rgba(255, 208, 0, 0.15);
            color: #ffd000;
            border: 1px solid rgba(255, 208, 0, 0.35);
        }

        /* Modal Footer */
        .patch-modal-footer {
            padding: 14px 24px;
            background: rgba(18, 10, 32, 0.9);
            border-top: 1px solid rgba(192, 132, 252, 0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 0.8rem;
            color: #8c82a5;
        }

        .patch-modal-confirm-btn {
            background: linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(192, 132, 252, 0.25));
            border: 1px solid rgba(0, 229, 255, 0.4);
            color: #ffffff;
            font-weight: 700;
            padding: 6px 16px;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s;
        }

        .patch-modal-confirm-btn:hover {
            background: linear-gradient(135deg, rgba(0, 229, 255, 0.35), rgba(192, 132, 252, 0.4));
            border-color: #00e5ff;
            box-shadow: 0 0 12px rgba(0, 229, 255, 0.3);
        }

        /* Responsive Styles */
        @media (max-width: 640px) {
            .patch-version-btn {
                padding: 3px 8px;
                font-size: 0.75rem;
            }
            .patch-version-btn .patch-text-label {
                display: none;
            }
            .patch-modal-container {
                max-height: 90vh;
                border-radius: 12px;
            }
            .patch-modal-header {
                padding: 14px 16px;
            }
            .patch-modal-title {
                font-size: 1rem;
            }
            .patch-modal-body {
                padding: 14px 16px;
                gap: 14px;
            }
            .patch-item {
                padding: 14px 14px;
            }
            .patch-change-row {
                font-size: 0.82rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// ─── Modal HTML Rendering ───
function getTagLabel(type) {
    switch (type) {
        case 'feat': return { label: '신규', className: 'feat' };
        case 'fix': return { label: '수정', className: 'fix' };
        case 'improve': return { label: '개선', className: 'improve' };
        case 'style': return { label: '디자인', className: 'style' };
        default: return { label: '안내', className: 'notice' };
    }
}

function renderPatchModal() {
    if (document.getElementById('patch-modal-overlay')) return;

    const latest = PATCH_NOTES[0] || { version: "v1.0.0" };

    const overlay = document.createElement('div');
    overlay.id = 'patch-modal-overlay';
    overlay.className = 'patch-modal-overlay';

    let listHtml = '';
    PATCH_NOTES.forEach((patch, index) => {
        const isLatest = index === 0;
        let changesHtml = '';
        (patch.changes || []).forEach(ch => {
            const tag = getTagLabel(ch.type);
            changesHtml += `
                <li class="patch-change-row">
                    <span class="patch-tag ${tag.className}">${tag.label}</span>
                    <span>${ch.text}</span>
                </li>
            `;
        });

        listHtml += `
            <div class="patch-item ${isLatest ? 'is-latest' : ''}">
                <div class="patch-item-header">
                    <div class="patch-item-version-group">
                        <span class="patch-item-version">${patch.version}</span>
                        ${isLatest ? '<span class="patch-modal-latest-badge">LATEST</span>' : ''}
                    </div>
                    <span class="patch-item-date">${patch.date}</span>
                </div>
                <h4 class="patch-item-title">${patch.title}</h4>
                <ul class="patch-item-list">
                    ${changesHtml}
                </ul>
            </div>
        `;
    });

    overlay.innerHTML = `
        <div class="patch-modal-container" onclick="event.stopPropagation()">
            <div class="patch-modal-header">
                <div class="patch-modal-title-wrap">
                    <h3 class="patch-modal-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        업데이트 & 패치노트
                    </h3>
                    <span class="patch-modal-latest-badge">${latest.version}</span>
                </div>
                <button class="patch-modal-close" onclick="closePatchNotesModal()" title="닫기">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div class="patch-modal-body">
                ${listHtml}
            </div>
            <div class="patch-modal-footer">
                <span>Dragonball Manager Version History</span>
                <button class="patch-modal-confirm-btn" onclick="closePatchNotesModal()">닫기</button>
            </div>
        </div>
    `;

    overlay.addEventListener('click', closePatchNotesModal);
    document.body.appendChild(overlay);

    // ESC Key to close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePatchNotesModal();
        }
    });
}

function openPatchNotesModal() {
    renderPatchModal();
    const overlay = document.getElementById('patch-modal-overlay');
    if (overlay) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closePatchNotesModal() {
    const overlay = document.getElementById('patch-modal-overlay');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ─── Mount Version Badge to Header ───
function mountPatchVersionBadge() {
    injectPatchNotesStyles();

    const latest = PATCH_NOTES[0] || { version: "v1.0.0" };

    // Create Badge Element
    const badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'patch-version-btn';
    badge.title = '클릭하여 패치노트 확인';
    badge.innerHTML = `
        <span class="patch-pulse-dot"></span>
        <span>${latest.version}</span>
        <span class="patch-text-label">패치노트</span>
    `;
    badge.addEventListener('click', (e) => {
        e.preventDefault();
        openPatchNotesModal();
    });

    // Mount Target:
    // 1. Explicit target container if present
    const explicitTarget = document.getElementById('patch-version-area');
    if (explicitTarget) {
        explicitTarget.innerHTML = '';
        explicitTarget.appendChild(badge);
        return;
    }

    // 2. Insert into .logo-area (right after logo text or before tabs)
    const logoArea = document.querySelector('.logo-area');
    if (logoArea) {
        const tabs = logoArea.querySelector('.page-switch-tabs');
        if (tabs) {
            logoArea.insertBefore(badge, tabs);
        } else {
            logoArea.appendChild(badge);
        }
        return;
    }

    // 3. Fallback: Top of main-header or top-header
    const header = document.querySelector('.main-header') || document.querySelector('.top-header');
    if (header) {
        header.prepend(badge);
    }
}

// Auto Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountPatchVersionBadge);
} else {
    mountPatchVersionBadge();
}

// Global functions for inline usage
window.openPatchNotesModal = openPatchNotesModal;
window.closePatchNotesModal = closePatchNotesModal;
