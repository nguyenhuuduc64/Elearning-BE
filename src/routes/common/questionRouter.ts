import { QuestionController } from '../../controller/Question.controller';
import { Router } from 'express';

const router = Router();

router.get('/:testId', QuestionController.getQuestionByTestId);

export default router;