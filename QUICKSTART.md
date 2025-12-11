# INTGAME 빠른 시작 가이드

## ⚡ 5분 안에 시작하기

### 1단계: 파일 준비
프로젝트 폴더의 모든 파일이 준비되어 있습니다.

### 2단계: 환경 설정
```bash
# .env.example을 복사하여 .env 파일 생성
cp .env.example .env

# .env 파일 편집 (필요시)
# 기본값으로 localhost/root/root/intgame 사용
```

### 3단계: 패키지 설치
```bash
npm install
```

### 4단계: MySQL 데이터베이스 설정
MySQL에 접속하여 다음 명령어 실행:

```sql
CREATE DATABASE intgame;
USE intgame;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE problems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    answer VARCHAR(255) NOT NULL,
    points INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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

INSERT INTO problems (title, description, answer, points) VALUES 
('OSINT Mission #1', '피싱 사이트에서 숨겨진 정보를 찾아라', 'matrix', 100);
```

### 5단계: 서버 실행
```bash
npm start
```

브라우저에서 http://localhost:3000 접속!

---

## 🎯 첫 문제 풀이 방법

1. 회원가입/로그인
2. 문제 목록에서 "OSINT Mission #1" 클릭
3. 힌트에 나온 URL (http://localhost:3000/phising.html) 접속
4. F12 (개발자 도구) 열기
5. HTML 소스 코드의 주석이나 숨겨진 요소 확인
6. 정답 찾아서 제출!

정답: `matrix`

---

## 🔧 문제 해결

### MySQL 연결 안 됨
```bash
# MySQL 서비스 실행 확인
# Windows: services.msc에서 MySQL 확인
# macOS: brew services start mysql
# Linux: sudo systemctl start mysql
```

### 포트 3000이 사용 중
`.env` 파일에서 PORT 변경:
```
PORT=8080
```

### bcrypt 설치 오류
```bash
npm install --build-from-source bcrypt
```

---

## 📚 추가 정보

- 전체 문서: README.md 참조
- 문제 추가: MySQL에 INSERT 후 views/problems/ 폴더에 EJS 파일 생성
- 디자인 수정: public/style.css 편집

Good luck, Detective! 🕵️‍♂️
