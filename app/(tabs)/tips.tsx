import { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const tips = [
  {
    title: 'Use unique passwords',
    short: 'Never reuse the same password for important accounts.',
    detail:
      'If one website has a data breach, a unique password prevents someone from trying the same password on your email or social media.',
  },
  {
    title: 'Choose long passphrases',
    short: 'Four or more unrelated words are a strong starting point.',
    detail:
      'Long passphrases are easier to remember than random characters. Avoid personal details, song titles, or phrases people could guess about you.',
  },
  {
    title: 'Turn on two-factor authentication',
    short: 'Use a second verification step where it is available.',
    detail:
      'Two-factor authentication adds another check after your password. An authenticator app is usually stronger than receiving codes by SMS.',
  },
  {
    title: 'Use a password manager',
    short: 'It can create and remember different passwords safely.',
    detail:
      'A password manager helps you avoid reusing passwords. Protect the manager itself with a long, unique master passphrase and two-factor authentication.',
  },
];

export default function SafetyTipsScreen() {
  const [openTip, setOpenTip] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Safety Tips</Text>
        <Text style={styles.subtitle}>
          Small habits make a big difference.
        </Text>

        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>🔐</Text>
          <Text style={styles.heroTitle}>Your password is private</Text>
          <Text style={styles.heroText}>
            KeySpark generates passwords and passphrases on your device. It
            does not save or send them anywhere.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Tap a card to learn more</Text>

        {tips.map((tip, index) => {
          const isOpen = openTip === index;

          return (
            <TouchableOpacity
              key={tip.title}
              style={styles.tipCard}
              onPress={() => setOpenTip(isOpen ? null : index)}
              activeOpacity={0.85}
            >
              <View style={styles.tipHeader}>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.plus}>{isOpen ? '−' : '+'}</Text>
              </View>

              <Text style={styles.tipShort}>{tip.short}</Text>

              {isOpen && <Text style={styles.tipDetail}>{tip.detail}</Text>}
            </TouchableOpacity>
          );
        })}

        <Text style={styles.footerText}>
          KeySpark gives educational guidance, not a guarantee of account
          security.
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
  heroCard: {
    backgroundColor: '#3B82F6',
    borderRadius: 20,
    padding: 20,
    marginBottom: 26,
  },
  heroEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 8,
  },
  heroText: {
    color: '#EAF2FF',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  tipCard: {
    backgroundColor: '#12305A',
    borderRadius: 16,
    padding: 17,
    marginBottom: 12,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tipTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
    paddingRight: 10,
  },
  plus: {
    color: '#60A5FA',
    fontSize: 27,
    fontWeight: '500',
  },
  tipShort: {
    color: '#C9D8EB',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  tipDetail: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#24446F',
  },
  footerText: {
    color: '#8FA8C6',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 14,
    paddingHorizontal: 12,
  },
});