export const SESSION_COOKIE = 'jabo_session';
export const readSessionToken = (req) => new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([^;]+)`).exec(req.headers.cookie || '')?.[1];
