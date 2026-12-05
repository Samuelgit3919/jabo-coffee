export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  if (err.name === 'MulterError') status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
  if (status === 500) console.error(err);
  let message = err.message;
  if (status === 413) message = 'That file or request is too large.';
  if (status === 500) message = 'Something went wrong on the server.';
  res.status(status).json({ error: message });
}
