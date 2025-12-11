# INTGAME - OSINT CTF Challenge Platform

사이버펑크 테마의 OSINT(Open Source Intelligence) CTF 챌린지 플랫폼입니다.

## 🚀 Features

- 사용자 인증 시스템 (회원가입/로그인)
- OSINT 문제 풀이
- 실시간 랭킹 시스템
- Matrix 테마 UI/UX
- 점수 추적 시스템

## 📋 Prerequisites

- Node.js (v14 이상)
- MySQL (v8 이상)

## 🛠️ Installation

1. 의존성 패키지 설치
```bash
npm install
```

2. 환경 변수 설정
```bash
cp .env.example .env
```

`.env` 파일을 열어 데이터베이스 정보를 수정하세요:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=intgame
SESSION_SECRET=your-secret-key-change-this
PORT=3000
```

3. 데이터베이스 설정

MySQL에 접속하여 다음 SQL을 실행하세요:

```sql
-- 데이터베이스 생성
CREATE DATABASE intgame;
USE intgame;

-- 사용자 테이블
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 문제 테이블
CREATE TABLE problems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    answer VARCHAR(255) NOT NULL,
    points INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 제출 기록 테이블
CREATE TABLE submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    problem_id INT NOT NULL,
    submitted_answer VARCHAR(255),
    is_correct BOOLEAN DEFAULT FALSE,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (problem_id) REFERENCES problems(id)
);

-- 샘플 문제 추가
INSERT INTO problems (title, description, answer, points) VALUES 
('OSINT Mission #1', '피싱 사이트에서 숨겨진 정보를 찾아라', 'matrix', 100);
```

## 🎮 Usage

1. 서버 시작
```bash
npm start
```

개발 모드 (nodemon 사용):
```bash
npm run dev
```

2. 브라우저에서 접속
```
http://localhost:3000
```

## 📁 Project Structure

```
intgame-ctf/
├── app.js                 # 메인 서버 파일
├── package.json          # 프로젝트 의존성
├── .env                  # 환경 변수 (생성 필요)
├── .env.example          # 환경 변수 예시
├── routes/
│   ├── auth.js          # 인증 라우트
│   ├── problems.js      # 문제 라우트
│   └── ranking.js       # 랭킹 라우트
├── views/
│   ├── home.ejs         # 홈 페이지
│   ├── login.ejs        # 로그인 페이지
│   ├── register.ejs     # 회원가입 페이지
│   ├── index.ejs        # 문제 목록
│   ├── problem.ejs      # 문제 상세
│   ├── ranking.ejs      # 랭킹 페이지
│   ├── result.ejs       # 결과 페이지
│   └── problems/
│       └── osint-1.ejs  # OSINT 문제 1
└── public/
    ├── style.css        # 메인 스타일시트
    ├── new.html         # 랜딩 페이지
    └── phising.html     # 피싱 페이지 (문제 1)
```

## 🎯 Adding New Problems

새로운 문제를 추가하려면:

1. MySQL에 문제 추가
```sql
INSERT INTO problems (title, description, answer, points) VALUES 
('문제 제목', '문제 설명', '정답', 점수);
```

2. `views/problems/` 폴더에 새 EJS 파일 생성
```
views/problems/osint-2.ejs
```

3. 문제 내용 작성

## 🔒 Security Notes

- `.env` 파일은 절대 Git에 커밋하지 마세요
- 프로덕션 환경에서는 강력한 SESSION_SECRET 사용
- 데이터베이스 비밀번호는 안전하게 관리
- SQL Injection 방지를 위해 Prepared Statements 사용됨

## 🐛 Troubleshooting

### MySQL 연결 오류
- MySQL 서버가 실행 중인지 확인
- `.env` 파일의 데이터베이스 정보 확인
- 데이터베이스 및 테이블이 생성되었는지 확인

### 포트 충돌
- `.env` 파일에서 PORT 변경

## 📝 License

MIT License

## 🤝 Contributing

CTF 문제 아이디어나 개선 사항이 있으시면 자유롭게 기여해주세요!
