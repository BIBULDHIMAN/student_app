import * as studentService from './student.service.js';

export const getStudents = (req, res, next) => {
  try {
    const students = studentService.getAllStudents();
    console.log(students)
    res.status(200).json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
};

export const getStudentById = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }

    const student = studentService.getStudentById(id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};
