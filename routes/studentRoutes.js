const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student');

router.get('/students', studentController.getAllStudents);
router.post('/students', studentController.createStudent);
router.put('/students/:SID', studentController.updateStudent);
router.delete('/students/:SID', studentController.deleteStudent);

module.exports = router;