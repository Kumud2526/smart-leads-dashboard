import express from 'express';
import {
  createLead,
  getLeads,
  getLead,
  updateLead,
  deleteLead,
  exportLeadsCSV,
} from '../controllers/leadController';
import { protect, adminOnly } from '../middleware/auth';

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
  .get(getLeads)
  .post(createLead);

router.get('/export/csv', exportLeadsCSV);

router.route('/:id')
  .get(getLead)
  .put(updateLead)
  .delete(adminOnly, deleteLead);

export default router;