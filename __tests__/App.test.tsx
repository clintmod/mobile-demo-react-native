import Clipboard from '@react-native-clipboard/clipboard';
import { render, screen, userEvent } from '@testing-library/react-native';
import React from 'react';

import { App } from '../src/App';

const pipelineBuild = { version: '1.2.3', number: '1790000000', commit: 'abcdef1234567' };

beforeEach(() => {
  Clipboard.setString('');
});

test('a pipeline build shows its version, number, time and short commit', async () => {
  await render(<App {...pipelineBuild} />);

  expect(screen.getByText('1.2.3')).toBeVisible();
  expect(screen.getByText('1790000000')).toBeVisible();
  expect(screen.getByText('2026-09-21T14:13:20.000Z')).toBeVisible();
  expect(screen.getByText('abcdef1')).toBeVisible();
  expect(screen.queryByText('Local build')).toBeNull();
});

test('a local build says so, and has nothing to copy', async () => {
  await render(<App version="0.0.0" number="1" commit="" />);

  expect(screen.getByText('Local build')).toBeVisible();
  expect(screen.queryByText('Version')).toBeNull();
  expect(screen.queryByRole('button')).toBeNull();
});

test("a build number that isn't a time still shows, with an unknown build time", async () => {
  await render(<App {...pipelineBuild} number="1.2.3-beta" />);

  expect(screen.getByText('1.2.3-beta')).toBeVisible();
  expect(screen.getByText('Unknown')).toBeVisible();
});

test('the button copies the version, number and whole commit, and says it did', async () => {
  const user = userEvent.setup();
  await render(<App {...pipelineBuild} />);
  expect(screen.queryByText('Copied')).toBeNull();

  await user.press(screen.getByRole('button', { name: 'Copy build details' }));

  expect(await Clipboard.getString()).toBe('1.2.3 (1790000000) abcdef1234567');
  expect(screen.getByText('Copied')).toBeVisible();
});
