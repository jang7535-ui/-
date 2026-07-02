# 신규입사자 안내 웹페이지

GitHub Pages에 바로 배포 가능한 정적 웹페이지입니다.

## 파일 구성

- `index.html` : 신규입사자 사용자 화면
- `admin.html` : 관리자 설정 화면
- `style.css` : 공통 디자인
- `app.js` : 사용자 화면 데이터 표시
- `admin.js` : 관리자 데이터 등록/삭제

## GitHub 등록 방법

1. GitHub에서 새 Repository 생성
2. 위 파일 전체 업로드
3. Repository 메뉴에서 `Settings` 클릭
4. 좌측 `Pages` 클릭
5. `Build and deployment`에서 Source를 `Deploy from a branch`로 선택
6. Branch를 `main`, 폴더를 `/root`로 선택
7. Save 클릭
8. 생성된 GitHub Pages URL 접속

## 관리자 페이지

- `https://계정명.github.io/저장소명/admin.html`

## 주의사항

현재 버전은 GitHub Pages에서 동작할 수 있도록 서버 없이 제작되었습니다.
관리자에서 입력한 데이터는 각 브라우저의 localStorage에 저장됩니다.

즉, 실제 운영에서 여러 관리자가 동일 데이터를 공유하려면 Firebase, Supabase, 별도 DB/API 서버 연동이 필요합니다.
