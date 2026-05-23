import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';

export const logout = async (req: AuthRequest, res: Response) => {
  try {
    res.json({ data: { message: 'Logged out successfully' } });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};