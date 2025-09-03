function ValidationAssignmentData(req, res, next) {
    const body = req.body;

    // ตรวจสอบ Title
    if (!body.title) {
        return res.status(400).json({ message: "Title is required" });
    }

    // ตรวจสอบ Content ต้องมีความยาว 500–1000 ตัวอักษร
    if (!body.content) {
        return res.status(400).json({ message: "Content is required" });
    }
    if (body.content.length < 500 || body.content.length > 1000) {
        return res.status(400).json({ message: "Content length must be between 500 and 1000 characters" });
    }

    // ตรวจสอบ Category ต้องเป็น Math, English, หรือ Biology เท่านั้น
    if (!body.category) {
        return res.status(400).json({ message: "Category is required" });
    }
    const allowedCategories = ["Math", "English", "Biology"];
    if (!allowedCategories.includes(body.category)) {
        return res.status(400).json({ message: "Category must be Math, English, or Biology" });
    }

    // ตรวจสอบ Email ต้องไม่ว่าง และต้องเป็นรูปแบบอีเมลที่ถูกต้อง
    if (!body.email) {
        return res.status(400).json({ message: "Email is required" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    next();
}

export default ValidationAssignmentData;
