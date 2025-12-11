const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();

// Login Page
router.get('/login', (req, res) => {
    res.render('login');
});

// Login Process
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).send('아이디와 비밀번호를 입력해주세요.');
    }

    try {
        const db = req.app.locals.db;
        const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);

        if (users.length === 0) {
            return res.status(401).send('존재하지 않는 사용자입니다.');
        }

        const user = users[0];
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).send('비밀번호가 일치하지 않습니다.');
        }

        req.session.user = {
            id: user.id,
            username: user.username
        };

        res.redirect('/home');
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).send('로그인 중 오류가 발생했습니다.');
    }
});

// Register Page
router.get('/register', (req, res) => {
    res.render('register');
});

// Register Process
router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).send('아이디와 비밀번호를 입력해주세요.');
    }

    if (password.length < 6) {
        return res.status(400).send('비밀번호는 최소 6자 이상이어야 합니다.');
    }

    try {
        const db = req.app.locals.db;
        
        // Check if username already exists
        const [existingUsers] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
        
        if (existingUsers.length > 0) {
            return res.status(409).send('이미 존재하는 사용자명입니다.');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);

        res.redirect('/auth/login');
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).send('회원가입 중 오류가 발생했습니다.');
    }
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
            return res.status(500).send('로그아웃 중 오류가 발생했습니다.');
        }
        res.redirect('/');
    });
});

module.exports = router;
