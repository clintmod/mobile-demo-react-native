import { builtAt, isLocal, shortCommit } from '../src/buildInfo';

const info = { version: '1.2.3', number: '1790000000', commit: 'abcdef1234567' };

test('the build number says when the build was made', () => {
  expect(builtAt(info)).toEqual(new Date('2026-09-21T14:13:20Z'));
});

test.each(['', '1', '42', '1.2.3', '-1790000000', '1790000000.5', '1790000000000', 'abc'])(
  "a build number of '%s' isn't a time",
  number => {
    expect(builtAt({ ...info, number })).toBeUndefined();
  },
);

test('the build number fits both stores', () => {
  // Google Play's limit is 2,100,000,000. Timestamps reach it in 2036.
  expect(Date.now() / 1000).toBeLessThan(2100000000);
});

test('a long commit is shortened and a missing one is fine', () => {
  expect(shortCommit(info)).toBe('abcdef1');
  expect(shortCommit({ ...info, commit: '' })).toBe('');
});

test('only a pipeline build has a commit', () => {
  expect(isLocal(info)).toBe(false);
  expect(isLocal({ ...info, commit: '' })).toBe(true);
});
