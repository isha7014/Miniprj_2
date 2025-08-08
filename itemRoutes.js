import express from 'express';
import { createItem, getItems } from '../controllers/itemController.js';


const router = express.Router();
router.post('/items', createItem);
router.get('/items', getItems);

export default router;

