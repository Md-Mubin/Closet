import express from 'express';
import getStore from '../../user-controllers/store/getStore.controller.js';
// import { shop } from '../../middleware/userAuth.middleware.js';
// import getHongoStore from '../../user-controllers/store/getHongoStore.controller.js';
import { getUserContent, Mango } from '../../imports.js';

const router = express.Router();

router.get('/', getStore);
// router.get('/', shop, getStore);

// router.get('/hongo', shop, getHongoStore);
// router.get('/pulse', shop, getUserContent(Pulse));
// router.get('/mango', shop, getUserContent(Mango));
router.get('/mango', getUserContent(Mango));

export default router;
