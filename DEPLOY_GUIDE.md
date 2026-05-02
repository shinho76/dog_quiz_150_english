# GitHub Pages 배포 가이드

이 문서는 강아지 퀴즈 게임을 GitHub Pages에 배포하는 방법을 안내합니다.

## 1. GitHub 저장소 생성

1. GitHub에 로그인합니다
2. 우측 상단의 `+` 버튼 클릭 → `New repository` 선택
3. Repository name 입력 (예: `dog-quiz-game`)
4. Public 선택
5. `Create repository` 클릭

## 2. 파일 업로드

### 방법 A: 웹 인터페이스 사용

1. 생성된 저장소 페이지에서 `uploading an existing file` 클릭
2. 모든 파일과 폴더를 드래그 앤 드롭
   - index.html
   - style.css
   - README.md
   - .gitignore
   - js/ 폴더
   - audio/ 폴더
3. `Commit changes` 클릭

### 방법 B: Git 명령어 사용

```bash
# 저장소 클론
git clone https://github.com/your-username/dog-quiz-game.git
cd dog-quiz-game

# 파일 복사 (압축 해제한 파일들을 여기에 복사)

# Git 추가 및 커밋
git add .
git commit -m "Initial commit: 강아지 퀴즈 게임"
git push origin main
```

## 3. GitHub Pages 활성화

1. 저장소 페이지에서 `Settings` 탭 클릭
2. 왼쪽 메뉴에서 `Pages` 클릭
3. `Source` 섹션에서:
   - Branch: `main` 선택
   - Folder: `/ (root)` 선택
4. `Save` 클릭

## 4. 배포 완료

- 몇 분 후 `https://your-username.github.io/dog-quiz-game/` 주소로 게임에 접속할 수 있습니다
- 배포 상태는 `Actions` 탭에서 확인할 수 있습니다

## 5. 업데이트 방법

파일을 수정한 후:

```bash
git add .
git commit -m "업데이트 내용 설명"
git push origin main
```

푸시 후 자동으로 GitHub Pages가 업데이트됩니다.

## 문제 해결

### 페이지가 표시되지 않는 경우
- Settings → Pages에서 정확히 설정되었는지 확인
- 배포 완료까지 최대 10분 정도 소요될 수 있음
- Actions 탭에서 배포 상태 확인

### 이미지나 음향이 작동하지 않는 경우
- 브라우저 콘솔에서 에러 확인
- 파일 경로가 올바른지 확인

## 추가 설정 (선택사항)

### 커스텀 도메인 설정
1. Settings → Pages → Custom domain에 도메인 입력
2. DNS 설정에서 GitHub Pages를 가리키도록 설정

### README 업데이트
- 배포된 URL을 README.md의 데모 섹션에 추가

---

배포 완료 후 친구들과 공유하여 함께 즐기세요! 🐾
