import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { BackHeader, Card, Screen, ScreenTitle } from '../../src/components/ui';
import { PRIVACY_POLICY, TERMS } from '../../src/data/legal';
import { colors, fontSize, spacing } from '../../src/theme';

/** In-app Privacy Policy / Terms reader (Settings → About). */
export default function LegalScreen() {
  const { doc } = useLocalSearchParams<{ doc?: string }>();
  const isTerms = doc === 'terms';
  const text = isTerms ? TERMS : PRIVACY_POLICY;
  const lines = text.split('\n');
  return (
    <Screen bottomPad={40}>
      <BackHeader label="Settings" />
      <ScreenTitle
        title={isTerms ? 'Terms & Conditions' : 'Privacy Policy'}
        subtitle="SimDeck — full text, in the app"
      />
      <Card>
        {lines.map((line, i) => {
          const isHeading =
            line.length > 0 &&
            line.length < 60 &&
            !line.endsWith('.') &&
            !line.includes(':') &&
            i > 1;
          return (
            <Text key={i} style={isHeading ? styles.heading : styles.body} selectable>
              {line}
            </Text>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: colors.amber,
    fontSize: fontSize.body,
    fontWeight: '800',
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  body: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 21, marginBottom: spacing.xs },
});
