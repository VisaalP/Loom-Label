const PBKDF2_ITERATIONS = 120000;
const SALT_LENGTH = 16;

const bytesToHex = (bytes) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

const hexToBytes = (hex) =>
  new Uint8Array(hex.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));

const derivePasswordHash = async (password, salt) => {
  const cryptoApi = globalThis.crypto;

  if (!cryptoApi?.subtle) {
    throw new Error('Secure browser cryptography is unavailable.');
  }

  const keyMaterial = await cryptoApi.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const hash = await cryptoApi.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMaterial,
    256
  );

  return bytesToHex(new Uint8Array(hash));
};

export const createPasswordCredential = async (password) => {
  const cryptoApi = globalThis.crypto;

  if (!cryptoApi?.getRandomValues) {
    throw new Error('Secure browser cryptography is unavailable.');
  }

  const salt = cryptoApi.getRandomValues(new Uint8Array(SALT_LENGTH));
  return {
    salt: bytesToHex(salt),
    passwordHash: await derivePasswordHash(password, salt),
  };
};

export const verifyPassword = async (password, credential) => {
  if (
    typeof credential?.salt !== 'string' ||
    !/^[0-9a-f]{32}$/i.test(credential.salt) ||
    typeof credential.passwordHash !== 'string' ||
    !/^[0-9a-f]{64}$/i.test(credential.passwordHash)
  ) {
    return false;
  }

  const passwordHash = await derivePasswordHash(password, hexToBytes(credential.salt));
  return passwordHash === credential.passwordHash;
};
