import Clipboard from '@react-native-clipboard/clipboard';
import React, { useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { BuildInfo, builtAt, isLocal, shortCommit, summary } from './buildInfo';

export function App(info: BuildInfo) {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.screen}>
        <Text style={styles.title}>Pipeline Demo</Text>
        <ScrollView>{isLocal(info) ? <Row label="Local build" /> : <PipelineBuild {...info} />}</ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function PipelineBuild(info: BuildInfo) {
  return (
    <>
      <Row label="Version" value={info.version} />
      <Row label="Build number" value={info.number} />
      <Row label="Built at" value={builtAt(info)?.toISOString() ?? 'Unknown'} />
      <Row label="Commit" value={shortCommit(info)} />
      <CopyButton text={summary(info)} />
    </>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    Clipboard.setString(text);
    setCopied(true);
  }

  return (
    <Pressable accessibilityRole="button" onPress={copy} style={styles.row}>
      <Text style={styles.button}>{copied ? 'Copied' : 'Copy build details'}</Text>
    </Pressable>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {value !== undefined && <Text style={styles.value}>{value}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  title: { fontSize: 24, padding: 16, color: '#1a237e' },
  row: { paddingHorizontal: 16, paddingVertical: 12 },
  label: { fontSize: 16, color: '#1c1b1f' },
  value: { fontSize: 14, color: '#49454f' },
  button: { fontSize: 16, color: '#1a237e' },
});
