import { changeAccount, SESSION_MS, signIn, signOut } from '../services/auth.service.js';
import { readSessionToken, SESSION_COOKIE } from '../utils/cookies.js';

const setCookie = (req, res, token) =>
  res.cookie(SESSION_COOKIE, token, { httpOnly: true, sameSite: 'strict', secure: req.secure, maxAge: SESSION_MS });

export async function login(req, res) {
  setCookie(req, res, await signIn(req.body?.username, req.body?.password));
  res.json({ ok: true });
}

export async function logout(req, res) {
  await signOut(readSessionToken(req));
  res.clearCookie(SESSION_COOKIE).json({ ok: true });
}

export async function updateAccount(req, res) {
  setCookie(req, res, await changeAccount(req.body || {}));
  res.json({ ok: true });
}
