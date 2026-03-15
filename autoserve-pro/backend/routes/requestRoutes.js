const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, updateStatus, remove } = require('../controllers/requestController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAll);
router.get('/:id', protect, getOne);
router.post('/', protect, create);
router.put('/:id', protect, update);
router.patch('/:id/status', protect, updateStatus);
router.delete('/:id', protect, remove);

module.exports = router;
