# TOYO RETRO GAME COLLECTION — WHITE ROOM

PWA 배포용 파일입니다. 게임 10종, WHITE ROOM 전시관, 설치 아이콘 02가 포함됩니다.

## GitHub Pages 배포
1. GitHub에서 새 공개 저장소를 만듭니다. 예: `toyo-retro-games`.
2. 압축파일을 풀어 **파일들을 저장소 최상위(root)**에 올립니다. ZIP 자체를 올리는 것이 아닙니다.
3. 저장소 Settings → Pages → Build and deployment → Source → Deploy from a branch를 선택합니다.
4. Branch는 main, 폴더는 /(root)로 선택하고 Save.
5. 배포가 완료되면 Settings → Pages에 표시된 실제 HTTPS URL을 엽니다. 저장소 이름이 위 예와 같다면 일반적으로 https://<계정명>.github.io/toyo-retro-games/ 형식입니다.
6. 갤럭시에서 크롬으로 접속하여 '앱 설치' 또는 크롬 메뉴(⋮)의 '홈 화면에 추가 / 앱 설치'를 선택합니다.
7. 첫 실행은 인터넷에 연결해 '오프라인 준비 완료' 표시를 기다립니다. 이후 네트워크를 끄고 재실행하여 확인합니다.

GitHub 공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
GitHub Pages의 공개 사이트는 다른 사람도 접속할 수 있습니다. 개인용 게임만 들어 있으며 외부 계정/API/광고는 사용하지 않습니다.

## 파일
- index.html: 게임 전체 + 전시관 + 조작 UI
- manifest.webmanifest: PWA 메타데이터
- sw.js: 오프라인 캐시
- icon-192.png, icon-512.png, icon-maskable-512.png: 설치 아이콘
- .nojekyll: GitHub Pages 정적 파일 설정

기존 HTML 게임 파일의 최고 기록은 저장 origin이 다르므로 새 PWA에 자동으로 이전되지 않습니다. PWA에서 새로 플레이한 최고 기록은 브라우저 저장소에 저장됩니다.

업데이트 시 index.html 및 필요한 파일을 교체하고 sw.js의 CACHE 버전을 올립니다. 다른 게임의 캐시를 지우지 않도록 scope별로 관리합니다.
