import { isValidSession } from '../services/auth.service.js';
import { readSessionToken } from '../utils/cookies.js';
import { HttpError } from '../utils/HttpError.js';

export async function requireAdmin(req, res, next) {
  if (!(await isValidSession(readSessionToken(req)))) throw new HttpError('Please sign in again.', 401);
  next();
}
