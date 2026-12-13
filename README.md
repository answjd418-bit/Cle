# Clé — 1차 개선 웹사이트

첨부된 8개 Figma 화면을 기반으로 만든 정적 HTML/CSS/JS 프로토타입입니다. 원본 비주얼을 보존하기 위해 본문은 WebP 이미지로 구성하고, 상단 메뉴와 일부 버튼은 실제 HTML로 연결했습니다. MAIN 메뉴를 유지하며 2차 MUSIC/DEBUT 개선은 적용하지 않았습니다. 음원 및 외부 SNS는 가상 브랜드 설정이므로 실제 재생/외부 연결은 구현하지 않았습니다. 멤버 버튼은 같은 페이지 내 해당 섹션으로 이동합니다.

## GitHub Pages 배포
1. GitHub에서 새 public repository (예: cle-website)를 생성합니다.
2. 압축을 풀고 폴더 **안의 모든 파일과 assets 폴더**를 저장소 최상위에 업로드합니다. index.html이 최상위에 있어야 합니다.
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save.
4. Pages에 표시되는 URL을 열면 됩니다.

로컬에서는 index.html을 열어 확인할 수 있습니다. 클립보드 복사는 HTTPS에서 정상 작동합니다. 모바일에서는 메뉴가 두 줄로 표시되고 이미지는 화면 너비에 맞게 축소됩니다. 본문 텍스트가 이미지이므로 완전한 반응형/접근성 구현을 위해서는 추후 개별 디자인 요소를 HTML로 재구성해야 합니다.
