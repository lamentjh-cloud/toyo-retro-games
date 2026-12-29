# AI TOYO Studio · Retro Game Collection
## Graphics Remaster — Complete Edition v1.1

2026-12-29 · 14종 통합 그래픽 리마스터

### 실행

1. ZIP을 전체 압축 해제합니다.
2. `index.html`을 브라우저에서 엽니다.
3. 원하는 게임을 선택합니다.

`games/`의 각 HTML은 독립 실행형입니다. 별도 설치, 라이브러리, 서버 또는 인터넷 연결이 필요하지 않습니다. 키보드와 화면상의 버튼을 이용할 수 있습니다.

### 수록 기종

| ID | 게임 | 원본 BGM |
|---|---|---|
| DR-01 | DUST RIDER | Dust & Sparks |
| CR-02 | CAVERN RUNNER | Blue Vector |
| ST-03 | SNOW TRACE | Alpine Glide |
| MW-04 | MARSH WATCH | Reed Country |
| CR-05 | COASTLINE RUN | Sunset Circuit |
| AE-06 | ABYSS EXPLORER | Below the Blue |
| LL-07 | LOCAL LINE | Last Local |
| OL-08 | ORBIT LANDER | Orbital Window |
| RC-09 | RIVER CREEL | Quiet Current |
| FR-10 | FIRE RESCUE | 원본 트랙 |
| TC-11 | TOWER CONTROL | Approach Clearance |
| ME-12 | MIDNIGHT EXPRESS | Lights Beyond the Breakwater |
| ML-13 | MOUNTAIN LIFT | 원본 트랙 |
| PM-14 | PLATFORM MASTER | 원본 트랙 |

### 변경 사항

- 기존 14종의 게임기 디자인, 조작, 물리 및 미션 규칙, 오리지널 BGM을 바탕으로 인게임 그래픽을 개량했습니다.
- LOCAL LINE v1.1: 가속·제동 레버 밑의 불투명한 CSS 패널을 제거하고 원본 사진의 부분 텍스처와 레버를 사용했습니다. 가동 부분만 움직이도록 구현했으며, 볼륨 손잡이도 중복 표시되지 않도록 교체했습니다.
- MOUNTAIN LIFT는 v1.1을 사용합니다.
- RIVER CREEL v1.1: 다섯 어종의 형태, 지느러미, 유영 애니메이션과 LCD 해상도 개선.
- ABYSS EXPLORER v1.1: 오징어의 움직이는 촉수, 파손된 침몰선과 해상도 개선.
- MIDNIGHT EXPRESS v1.1: 야간 바다, 달빛, 해안선, 갑판, 주변 선박·암초 그래픽 개선.
- 각 게임의 BGM ON/OFF 및 BGM 음량은 효과음 SOUND, VOL과 별도로 제어됩니다. 브라우저 자동 재생 제한 때문에 최초 클릭 또는 키 입력 이후 재생됩니다.
- 화면 미리보기는 코드에서 실제로 렌더링한 캔버스 이미지와 원본 게임기 디자인을 합성한 것입니다.

### GitHub Pages

1. 이 ZIP을 압축 해제합니다.
2. GitHub 저장소를 생성한 뒤 압축 해제한 파일과 폴더를 저장소 루트에 올립니다. 바깥쪽 폴더 자체가 아니라 그 안의 `index.html`, `games/`, `previews/`, `.nojekyll`, `README.md`를 유지합니다.
3. 저장소의 Settings → Pages에서 Deploy from a branch를 선택하고, 업로드한 브랜치(예: main)와 /(root)를 선택하여 저장합니다.
4. GitHub Pages 배포가 끝나면 표시되는 사이트 주소로 접속합니다.

별도 빌드나 패키지 설치가 필요하지 않습니다. 실제 GitHub 저장소에는 아직 업로드하지 않았습니다.

공개 배포용 파일 구조를 준비했으며, 재사용·재배포 라이선스는 별도로 지정하지 않았습니다.

### 검증 범위

새 6종과 LOCAL LINE은 JS 실행, 게임 상태 업데이트, Canvas 렌더링, 원본 BGM의 이벤트 예약, BGM 토글·음량 이벤트를 검증했습니다. 추가 수정한 수중 3종의 JS 실행, 게임 루프, 캔버스 렌더링, 원본 BGM 예약 및 볼륨 토글도 동일한 방식으로 확인했습니다. 전체 14종 파일과 갤러리 상대 경로, ZIP 무결성을 확인했습니다. 실제 브라우저의 화면 및 스피커 청음, 모든 스테이지 완주 테스트는 아직 진행하지 않았습니다.

© AI TOYO Studio
