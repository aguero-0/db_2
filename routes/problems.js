const express = require('express');
const router = express.Router();

// Authentication Middleware
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    next();
};

// Problems List
router.get('/', requireAuth, async (req, res) => {
    try {
        const db = req.app.locals.db;
        const [problems] = await db.query('SELECT * FROM problems ORDER BY id');
        res.render('index', { 
            user: req.session.user, 
            problems 
        });
    } catch (error) {
        console.error('Problems list error:', error);
        res.status(500).send('문제 목록을 불러오는 중 오류가 발생했습니다.');
    }
});

// Problem Detail
router.get('/:id', requireAuth, async (req, res) => {
    const problemId = req.params.id;

    try {
        const db = req.app.locals.db;
        const [problems] = await db.query('SELECT * FROM problems WHERE id = ?', [problemId]);

        if (problems.length === 0) {
            return res.status(404).send('존재하지 않는 문제입니다.');
        }

        const problem = problems[0];

        // Check if user already solved this problem
        const [submissions] = await db.query(
            'SELECT * FROM submissions WHERE user_id = ? AND problem_id = ? AND is_correct = 1',
            [req.session.user.id, problemId]
        );

        const isSolved = submissions.length > 0;

        res.render('problem', { 
            user: req.session.user, 
            problem, 
            isSolved 
        });
    } catch (error) {
        console.error('Problem detail error:', error);
        res.status(500).send('문제를 불러오는 중 오류가 발생했습니다.');
    }
});

// Submit Answer
router.post('/:id/submit', requireAuth, async (req, res) => {
    const problemId = req.params.id;
    const { answer } = req.body;

    if (!answer) {
        return res.status(400).send('답을 입력해주세요.');
    }

    try {
        const db = req.app.locals.db;

        // Get problem details
        const [problems] = await db.query('SELECT * FROM problems WHERE id = ?', [problemId]);

        if (problems.length === 0) {
            return res.status(404).send('존재하지 않는 문제입니다.');
        }

        const problem = problems[0];

        // Check if user already solved this problem
        const [existingSolutions] = await db.query(
            'SELECT * FROM submissions WHERE user_id = ? AND problem_id = ? AND is_correct = 1',
            [req.session.user.id, problemId]
        );

        if (existingSolutions.length > 0) {
            return res.render('result', {
                user: req.session.user,
                success: false,
                message: '이미 해결한 문제입니다.'
            });
        }

        // Check answer
        const isCorrect = answer.trim().toLowerCase() === problem.answer.toLowerCase();

        // Record submission
        await db.query(
            'INSERT INTO submissions (user_id, problem_id, submitted_answer, is_correct) VALUES (?, ?, ?, ?)',
            [req.session.user.id, problemId, answer, isCorrect]
        );

        // If correct, update user's score
        if (isCorrect) {
            await db.query(
                'UPDATE users SET score = score + ? WHERE id = ?',
                [problem.points, req.session.user.id]
            );
        }

        res.render('result', {
            user: req.session.user,
            success: isCorrect,
            message: isCorrect ? '정답입니다!' : '오답입니다. 다시 시도해보세요.',
            points: isCorrect ? problem.points : 0
        });
    } catch (error) {
        console.error('Submit answer error:', error);
        res.status(500).send('답안 제출 중 오류가 발생했습니다.');
    }
});

module.exports = router;
