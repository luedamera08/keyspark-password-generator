import * as Clipboard from 'expo-clipboard';
import * as Crypto from 'expo-crypto';
import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const words = [
  'amber',
  'apple',
  'beacon',
  'birch',
  'blue',
  'breeze',
  'candle',
  'cedar',
  'cloud',
  'coral',
  'dawn',
  'delta',
  'ember',
  'fern',
  'forest',
  'glow',
  'harbor',
  'honey',
  'iris',
  'juniper',
  'lagoon',
  'maple',
  'meadow',
  'moon',
  'nova',
  'ocean',
  'pearl',
  'river',
  'saffron',
  'solar',
  'stone',
  'violet',
  'willow',
  'winter',
];

export default function PassphraseScreen() {
  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [passphrase, setPassphrase] = useState('');
  const [copied, setCopied] = useState(false);

  const getRandomIndex = (max: number) => {
    const limit = 256 - (256 % max);
    let byte = Crypto.getRandomBytes(1)[0];

    while (byte >= limit) {
      byte = Crypto.getRandomBytes(1)[0];
    }

    return byte % max;
  };

  const generatePassphrase = () => {
    const selectedWords: string[] = [];

    for (let i = 0; i < wordCount; i++) {
      selectedWords.push(words[getRandomIndex(words.length)]);
    }

    setPassphrase(selectedWords.join(separator));
    setCopied(false);
  };

  const copyPassphrase = async () => {
    if (!passphrase) {
      Alert.alert('Generate first', 'Create a passphrase before copying it.');
      return;
    }

    await Clipboard.setStringAsync(passphrase);
    setCopied(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Passphrase</Text>
        <Text style={styles.subtitle}>
          Easy to remember. Harder to guess.
        </Text>

        <View style={styles.resultCard}>
          <Text style={styles.resultText}>
            {passphrase || 'Your passphrase will appear here'}
          </Text>

          <TouchableOpacity style={styles.copyButton} onPress={copyPassphrase}>
            <Text style={styles.copyButtonText}>
              {copied ? 'Copied!' : 'Copy'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Number of words</Text>

          <View style={styles.choiceRow}>
            {[3, 4, 5, 6].map((count) => (
              <TouchableOpacity
                key={count}
                style={[
                  styles.choiceButton,
                  wordCount === count && styles.choiceButtonActive,
                ]}
                onPress={() => setWordCount(count)}
              >
                <Text
                  style={[
                    styles.choiceText,
                    wordCount === count && styles.choiceTextActive,
                  ]}
                >
                  {count}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Word separator</Text>

          <View style={styles.choiceRow}>
            <TouchableOpacity
              style={[
                styles.choiceButton,
                separator === '-' && styles.choiceButtonActive,
              ]}
              onPress={() => setSeparator('-')}
            >
              <Text
                style={[
                  styles.choiceText,
                  separator === '-' && styles.choiceTextActive,
                ]}
              >
                Hyphen
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.choiceButton,
                separator === ' ' && styles.choiceButtonActive,
              ]}
              onPress={() => setSeparator(' ')}
            >
              <Text
                style={[
                  styles.choiceText,
                  separator === ' ' && styles.choiceTextActive,
                ]}
              >
                Space
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={generatePassphrase}
        >
          <Text style={styles.generateButtonText}>Generate passphrase</Text>
        </TouchableOpacity>

        <Text style={styles.tip}>
          A longer passphrase made from unrelated words is easier to remember
          than a random-looking password.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B1F3A',
  },
  container: {
    paddingTop: 58,
    paddingHorizontal: 22,
    paddingBottom: 40,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: '#B9C8DD',
    fontSize: 16,
    marginTop: 6,
    marginBottom: 26,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 22,
  },
  resultText: {
    color: '#0B1F3A',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  copyButton: {
    alignSelf: 'center',
    backgroundColor: '#E8F1FF',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 28,
  },
  copyButtonText: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '700',
  },
  section: {
    backgroundColor: '#12305A',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 15,
  },
  choiceRow: {
    flexDirection: 'row',
    gap: 10,
  },
  choiceButton: {
    flex: 1,
    backgroundColor: '#24446F',
    borderRadius: 11,
    paddingVertical: 12,
    alignItems: 'center',
  },
  choiceButtonActive: {
    backgroundColor: '#3B82F6',
  },
  choiceText: {
    color: '#DCE8F8',
    fontSize: 15,
    fontWeight: '700',
  },
  choiceTextActive: {
    color: '#FFFFFF',
  },
  generateButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  tip: {
    color: '#A9BDD8',
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 18,
    paddingHorizontal: 10,
  },
});