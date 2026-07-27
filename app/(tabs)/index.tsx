import * as Clipboard from 'expo-clipboard';
import * as Crypto from 'expo-crypto';
import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [length, setLength] = useState(16);
  const [lowercase, setLowercase] = useState(true);
  const [uppercase, setUppercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
    const getRandomIndex = (max: number) => {
    const limit = 256 - (256 % max);
    let byte = Crypto.getRandomBytes(1)[0];

    while (byte >= limit) {
      byte = Crypto.getRandomBytes(1)[0];
    }

    return byte % max;
  };

  const generatePassword = () => {
    const lower = excludeSimilar
      ? 'abcdefghjkmnpqrstuvwxyz'
      : 'abcdefghijklmnopqrstuvwxyz';

    const upper = excludeSimilar
      ? 'ABCDEFGHJKMNPQRSTUVWXYZ'
      : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    const digits = excludeSimilar ? '23456789' : '0123456789';
    const special = '!@#$%^&*_-+=?';

    const groups: string[] = [];

    if (lowercase) groups.push(lower);
    if (uppercase) groups.push(upper);
    if (numbers) groups.push(digits);
    if (symbols) groups.push(special);

    if (groups.length === 0) {
      Alert.alert(
        'Choose a character type',
        'Turn on at least one option before generating a password.'
      );
      return;
    }

    const characters: string[] = [];

    groups.forEach((group) => {
      characters.push(group[getRandomIndex(group.length)]);
    });

    const allCharacters = groups.join('');

    while (characters.length < length) {
      characters.push(allCharacters[getRandomIndex(allCharacters.length)]);
    }

    for (let i = characters.length - 1; i > 0; i--) {
      const j = getRandomIndex(i + 1);
      [characters[i], characters[j]] = [characters[j], characters[i]];
    }

    setPassword(characters.join(''));
    setCopied(false);
  };

  const copyPassword = async () => {
    if (!password) {
      Alert.alert('Generate first', 'Create a password before copying it.');
      return;
    }

    await Clipboard.setStringAsync(password);
    setCopied(true);
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>KeySpark</Text>
        <Text style={styles.subtitle}>
          Generate strong passwords locally
        </Text>

        <View style={styles.passwordCard}>
        <Text style={styles.passwordText}>
  {password || 'Your password will appear here'}
</Text>

  <TouchableOpacity style={styles.copyButton} onPress={copyPassword}>
         <Text style={styles.copyButtonText}>
  {copied ? 'Copied!' : 'Copy'}
</Text>   
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Password length</Text>
            <Text style={styles.lengthNumber}>{length}</Text>
          </View>

          <View style={styles.lengthButtons}>
            <TouchableOpacity
              style={styles.smallButton}
              onPress={() => setLength(Math.max(8, length - 1))}
            >
              <Text style={styles.smallButtonText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.lengthText}>{length} characters</Text>

            <TouchableOpacity
              style={styles.smallButton}
              onPress={() => setLength(Math.min(32, length + 1))}
            >
              <Text style={styles.smallButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Setting
            label="Lowercase letters"
            value={lowercase}
            onValueChange={setLowercase}
          />
          <Setting
            label="Uppercase letters"
            value={uppercase}
            onValueChange={setUppercase}
          />
          <Setting
            label="Numbers"
            value={numbers}
            onValueChange={setNumbers}
          />
          <Setting
            label="Symbols"
            value={symbols}
            onValueChange={setSymbols}
          />
          <Setting
            label="Exclude similar characters"
            value={excludeSimilar}
            onValueChange={setExcludeSimilar}
          />
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generatePassword}>
          <Text style={styles.generateButtonText}>Generate password</Text>
        </TouchableOpacity>

        <Text style={styles.privacyNote}>
          Your password stays on this device. Nothing is saved or sent.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Setting({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingText}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#475569', true: '#3B82F6' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B1F3A',
  },
  container: {
    padding: 22,
    paddingBottom: 40,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 18,
  },
  subtitle: {
    color: '#B9C8DD',
    fontSize: 16,
    marginTop: 6,
    marginBottom: 26,
  },
  passwordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 22,
  },
  passwordText: {
    color: '#0B1F3A',
    fontSize: 16,
    fontWeight: '600',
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  lengthNumber: {
    color: '#60A5FA',
    fontSize: 24,
    fontWeight: '800',
  },
  lengthButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  smallButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  lengthText: {
    color: '#DCE8F8',
    fontSize: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#24446F',
  },
  settingText: {
    color: '#FFFFFF',
    fontSize: 15,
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
  privacyNote: {
    color: '#A9BDD8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 18,
    paddingHorizontal: 14,
  },
});