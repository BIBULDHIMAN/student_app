import { Router } from 'express';
import * as studentController from './student.controller.js';

const router = Router();

router.get('/', studentController.getStudents);
router.get('/:id', studentController.getStudentById);

export default router;
