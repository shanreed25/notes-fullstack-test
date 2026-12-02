import { Router } from "express";
import apiRoutes from "./api/index.js";


const router = Router();
router.get('/', (req, res) => {
  res.json('Hello, From Express Server!');
});


router.use('/api', apiRoutes);
 
router.use((req, res) => {
  res.status(404).json('<h1>😝 404 Error!</h1>');
});
 
export default router;