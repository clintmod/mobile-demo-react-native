import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer, { ReactTestRenderer as Rendered } from 'react-test-renderer';

import { App } from '../src/App';
import { BuildInfo } from '../src/buildInfo';

async function textOnScreen(info: BuildInfo): Promise<string[]> {
  let screen: Rendered | undefined;
  await ReactTestRenderer.act(async () => {
    screen = ReactTestRenderer.create(<App {...info} />);
  });
  return screen!.root.findAllByType(Text).map(text => text.props.children);
}

test('a pipeline build shows where it came from', async () => {
  const text = await textOnScreen({ version: '1.2.3', number: '1790000000', commit: 'abcdef1234567' });
  expect(text).toEqual(expect.arrayContaining(['1.2.3', '1790000000', 'abcdef1']));
});

test('a local build says so', async () => {
  const text = await textOnScreen({ version: '0.0.0', number: '1', commit: '' });
  expect(text).toEqual(['Pipeline Demo', 'Local build']);
});
