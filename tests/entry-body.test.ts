import { describe, expect, it } from 'vitest';
import { entryBodySchema } from '../src/validation/entry-body.js';

describe('entryBodySchema', () => {
  it('strips HTML tags from content', () => {
    const { content } = entryBodySchema.parse({
      title: 'First entry',
      mood: 'good',
      content: '<b>hello</b> world',
    });
    expect(content).toBe('hello world');
  });
});
