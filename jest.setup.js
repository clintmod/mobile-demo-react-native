import { NativeModules } from 'react-native';
import mock from 'react-native-safe-area-context/jest/mock';

jest.mock('react-native-safe-area-context', () => mock);

// Stands in for the clipboard's Java and Objective-C, which don't exist here. The library's own
// JavaScript still runs, so the tests notice if it stops calling the native side.
let clipboard = '';
NativeModules.RNCClipboard = {
  setString: text => {
    clipboard = text;
  },
  getString: async () => clipboard,
  addListener: () => {},
  removeListeners: () => {},
};
