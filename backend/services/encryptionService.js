const crypto = require('crypto');

const ALGORITHM = 'aes-256-cbc';
const SALT = 'accident_portal_salt_node';
const IV_LENGTH = 16; // AES block size is 16 bytes

// Derive a secure 32-byte key from the configured password (or a default fallback)
const rawKey = process.env.FILE_ENCRYPTION_KEY || 'gov_accident_portal_encryption_secret_passphrase';
const KEY = crypto.scryptSync(rawKey, SALT, 32);

/**
 * Encrypt a buffer using AES-256-CBC
 * @param {Buffer} buffer - The raw file buffer to encrypt
 * @returns {Buffer} - Encrypted buffer with IV prepended
 */
function encryptBuffer(buffer) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
  // Prepend IV to the encrypted buffer so we can read it during decryption
  return Buffer.concat([iv, encrypted]);
}

/**
 * Decrypt a buffer using AES-256-CBC
 * @param {Buffer} buffer - The encrypted buffer (IV prepended)
 * @returns {Buffer} - The decrypted raw file buffer
 */
function decryptBuffer(buffer) {
  if (buffer.length < IV_LENGTH) {
    throw new Error('Invalid file format: buffer too short');
  }
  const iv = buffer.slice(0, IV_LENGTH);
  const encryptedText = buffer.slice(IV_LENGTH);
  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
  const decrypted = Buffer.concat([decipher.update(encryptedText), decipher.final()]);
  return decrypted;
}

module.exports = {
  encryptBuffer,
  decryptBuffer
};
