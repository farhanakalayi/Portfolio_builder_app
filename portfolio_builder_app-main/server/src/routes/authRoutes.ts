import express from 'express';
import { registerUser, loginUser, getProfile, updateProfile, forgotPassword, resetPassword } from '../controllers/authController';
import { registerValidation, loginValidation, forgotPasswordValidation, resetPasswordValidation } from '../validations/authValidation';
import { validate } from '../middleware/validateMiddleware';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/register', registerValidation, validate, registerUser);
router.post('/login', loginValidation, validate, loginUser);
router.post('/forgot-password', forgotPasswordValidation, validate, forgotPassword);
router.post('/reset-password/:token', resetPasswordValidation, validate, resetPassword);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
export default router;
