const express = require('express');
const router = express.Router();

// Authentication Middleware
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    next();
};

// Ranking Page
router.get('/', requireAuth, async (req, res) => {
    try {
        const db = req.app.locals.db;
        const [rankings] = await db.query(
            'SELECT username, score FROM users ORDER BY score DESC, id ASC'
        );

        res.render('ranking', { 
            user: req.session.user, 
            rankings 
        });
    } catch (error) {
        console.error('Ranking error:', error);
        res.status(500).send('랭킹을 불러오는 중 오류가 발생했습니다.');
    }
});

module.exports = router;
