# 우리동네하백태권도 랜딩페이지

AI 기반 태권도 융복합 명상 프로그램 랜딩페이지입니다.

## 📁 파일 구성

- `index.html` - 메인 랜딩페이지
- `style.css` - 스타일시트
- `script.js` - JavaScript 인터랙션
- `thank-you.html` - 신청 완료 페이지
- `README.md` - 사용 설명서

## 🚀 사용 방법

### 1. 로컬에서 테스트
브라우저에서 `index.html` 파일을 열어 확인할 수 있습니다.

### 2. 이메일 수신 설정 (중요!)

현재 무료 체험 신청 폼은 **FormSubmit.co** 서비스를 사용합니다.

#### 첫 사용 시 이메일 인증 필요:

1. 웹사이트를 방문하여 무료 체험 신청 폼을 제출합니다
2. **p100098@hanmail.net**으로 FormSubmit에서 인증 이메일이 발송됩니다
3. 이메일을 열고 **"Activate Form"** 버튼을 클릭합니다
4. 인증 완료 후부터는 모든 신청이 자동으로 이메일로 전송됩니다

#### 수신되는 정보:
- 학부모 성함
- 연락처
- 자녀 이름
- 자녀 나이
- 문의 사항

### 3. 웹사이트 배포

#### 3-1. 무료 호스팅 (추천)

**GitHub Pages (무료):**
1. GitHub 계정 생성
2. 새 Repository 생성
3. 모든 파일 업로드
4. Settings > Pages에서 배포 활성화
5. 제공된 URL로 접속 가능

**Netlify (무료):**
1. netlify.com 접속
2. 폴더를 드래그 앤 드롭으로 업로드
3. 자동으로 URL 생성됨

**Vercel (무료):**
1. vercel.com 접속
2. 프로젝트 업로드
3. 배포 완료

#### 3-2. 배포 후 설정 변경

`index.html` 파일에서 아래 부분을 실제 도메인으로 변경:

```html
<!-- 현재 -->
<input type="hidden" name="_next" value="thank-you.html">

<!-- 배포 후 변경 -->
<input type="hidden" name="_next" value="https://실제도메인.com/thank-you.html">
```

## 📧 이메일 주소 변경 방법

다른 이메일로 신청 내역을 받고 싶다면:

`index.html` 파일에서:
```html
<!-- 현재 -->
<form action="https://formsubmit.co/p100098@hanmail.net" method="POST">

<!-- 변경 예시 -->
<form action="https://formsubmit.co/새이메일@example.com" method="POST">
```

변경 후 다시 인증 과정을 거쳐야 합니다.

## 📱 반응형 디자인

모든 디바이스에서 최적화되어 표시됩니다:
- 모바일 (320px~)
- 태블릿 (768px~)
- 데스크탑 (1024px~)

## 🎨 색상 테마

- 주 색상: Navy Blue (#1e3a8a)
- 강조 색상: Red (#dc2626), Yellow (#f59e0b)
- 배경: White (#ffffff), Gray (#f3f4f6)

## 🔧 커스터마이징

### 연락처 정보 변경
`index.html`에서 두 곳을 수정:
1. 무료 체험 신청 섹션의 contact-details
2. 푸터의 footer-contact

### 수강료 변경
`index.html`의 pricing-section에서 가격 수정 가능

### 색상 변경
`style.css`의 `:root` 섹션에서 CSS 변수 수정:
```css
:root {
    --primary-blue: #1e3a8a;
    --primary-red: #dc2626;
    --primary-yellow: #f59e0b;
}
```

## ⚠️ 주의사항

1. **FormSubmit 인증**: 첫 사용 시 반드시 이메일 인증 필요
2. **로컬 테스트**: FormSubmit은 실제 인터넷 연결 필요 (로컬 파일에서는 제출이 안 될 수 있음)
3. **스팸 필터**: 신청 이메일이 스팸함에 들어갈 수 있으니 확인 필요
4. **도메인 변경**: 실제 배포 시 _next 값을 실제 도메인으로 변경

## 📞 도장 정보

- **위치**: 광주북구 하백로9 3층
- **전화**: 010-3162-1570
- **운영시간**: 월-금 13:00-22:00 / 토 09:00-11:00

## 📄 라이선스

본 웹사이트는 우리동네하백태권도를 위해 제작되었습니다.
