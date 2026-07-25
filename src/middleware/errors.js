export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function duplicateKeyMessage(error) {
  const collection = error.keyPattern ? Object.keys(error.keyPattern) : [];

  if (collection.includes('email')) return 'An account with this email already exists.';
  if (collection.includes('googleId')) return 'This Google account is already linked to another user.';
  if (collection.includes('date')) return 'An outfit is already planned for this date.';

  return 'This item already exists.';
}

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.code === 11000) {
    return res.status(409).json({ message: duplicateKeyMessage(error) });
  }
  res.status(error.status ?? 500).json({ message: error.message ?? 'Unexpected server error.' });
}
