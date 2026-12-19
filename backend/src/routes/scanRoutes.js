import { Router } from 'express';
import { scanJob, scanMessage, scanUrl, getHistory } from '../controllers/scanController.js';

const router = Router();

router.post('/job', scanJob);
router.post('/message', scanMessage);
router.post('/url', scanUrl);
router.get('/history', getHistory);

export default router;
