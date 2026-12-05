import { describe, expect, it } from 'vitest';
import { createPasswordCredential, verifyPassword } from './auth';

describe('password credentials', () => {
  it('verifies the original password and rejects a different one', async () => {
    const credential = await createPasswordCredential('correct-horse-battery');

    await expect(verifyPassword('correct-horse-battery', credential)).resolves.toBe(true);
    await expect(verifyPassword('another-password', credential)).resolves.toBe(false);
  });

  it('creates a unique salt for each credential', async () => {
    const first = await createPasswordCredential('same-password');
    const second = await createPasswordCredential('same-password');

    expect(first.salt).not.toBe(second.salt);
    expect(first.passwordHash).not.toBe(second.passwordHash);
  });
});
