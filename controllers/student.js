const db = require('../config/db');

// 1. Lấy danh sách tất cả sinh viên (READ)
exports.getAllStudents = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM STUDENT');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Thêm sinh viên mới (CREATE)
exports.createStudent = async (req, res) => {
    const { SID, SNAME, EMAIL, Tutor_Id } = req.body;
    try {
        await db.query(
            'INSERT INTO STUDENT (SID, SNAME, EMAIL, Tutor_Id) VALUES (?, ?, ?, ?)',
            [SID, SNAME, EMAIL, Tutor_Id || null]
        );
        res.status(201).json({ message: 'Thêm sinh viên thành công!', SID: SID });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Cập nhật thông tin sinh viên (UPDATE)
exports.updateStudent = async (req, res) => {
    const { SID } = req.params;
    const { SNAME, EMAIL, Tutor_Id } = req.body;
    try {
        await db.query(
            'UPDATE STUDENT SET SNAME = ?, EMAIL = ?, Tutor_Id = ? WHERE SID = ?',
            [SNAME, EMAIL, Tutor_Id || null, SID]
        );
        res.status(200).json({ message: 'Cập nhật thông tin sinh viên thành công!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Xóa sinh viên (DELETE)
exports.deleteStudent = async (req, res) => {
    const { SID } = req.params;
    try {
        await db.query('DELETE FROM STUDENT WHERE SID = ?', [SID]);
        res.status(200).json({ message: `Đã xóa sinh viên có mã ${SID}!` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};