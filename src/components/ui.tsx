import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, CONTENT_MAX_WIDTH, flightCategoryColor, fontSize, radius, spacing } from '../theme';

/* ------------------------------------------------------------------ */

export function Screen({
  children,
  bottomPad = 120,
}: {
  children: React.ReactNode;
  bottomPad?: number;
}) {
  const insets = useSafeAreaInsets();
  // WEB top padding comes from CSS env() directly, NOT from the JS
  // safe-area insets. react-native-safe-area-context's web provider
  // measures env() through a probe element whose value lands
  // asynchronously (and can stay 0 in an installed PWA), so the first
  // paint put page titles under the status bar and then JUMPED when
  // the inset arrived — the "title cut at the top / scroll jump" bug.
  // A CSS calc() in the style itself is correct at first paint, every
  // paint. Native keeps the JS inset path (untouched, it works there).
  const topPad: number | string =
    Platform.OS === 'web'
      ? `calc(${spacing.lg}px + env(safe-area-inset-top, 0px))`
      : spacing.lg + insets.top;
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.screenContent, { paddingBottom: bottomPad, paddingTop: topPad }]}>
      <View style={styles.screenInner}>{children}</View>
    </ScrollView>
  );
}

/**
 * Back control for non-tab screens (the Tools-group pages). Falls back
 * to the Tools hub when there is no navigation history (deep link /
 * fresh PWA load), so it always lands somewhere sensible.
 */
export function BackHeader({ label = 'Tools' }: { label?: string }) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        if (router.canGoBack()) router.back();
        else router.navigate('/tools');
      }}
      style={({ pressed }) => [styles.backBtn, pressed && styles.btnPressed]}
      accessibilityRole="button"
      accessibilityLabel={`Back to ${label}`}>
      <Ionicons name="chevron-back" size={20} color={colors.cyan} />
      <Text style={styles.backBtnText}>{label}</Text>
    </Pressable>
  );
}

export function ScreenTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.titleBlock}>
      <View style={styles.titleEyebrow}>
        <Ionicons name="airplane" size={13} color={colors.amber} />
        <Text style={styles.eyebrowText}>SIMDECK</Text>
        <View style={styles.eyebrowLine} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function CardTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.cardTitle}>{children}</Text>;
}

export function DataRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <View style={styles.dataRow}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={[styles.dataValue, accent && styles.dataValueAccent]}>{value}</Text>
    </View>
  );
}

export function PrimaryButton({
  title,
  onPress,
  disabled,
  loading,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.primaryBtn,
        (disabled || loading) && styles.btnDisabled,
        pressed && styles.btnPressed,
      ]}>
      {loading ? (
        <ActivityIndicator color="#1A1206" />
      ) : (
        <Text style={styles.primaryBtnText}>{title}</Text>
      )}
    </Pressable>
  );
}

export function GhostButton({
  title,
  onPress,
  danger,
}: {
  title: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.ghostBtn, pressed && styles.btnPressed]}>
      <Text style={[styles.ghostBtnText, danger && styles.ghostBtnDanger]}>{title}</Text>
    </Pressable>
  );
}

export function Field({
  label,
  ...props
}: { label: string } & TextInputProps) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        {...props}
        style={[styles.field, props.style]}
        placeholderTextColor={colors.textFaint}
        autoCapitalize="characters"
        autoCorrect={false}
      />
    </View>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.segmented}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.segment, active && styles.segmentActive]}>
            <Text style={[styles.segmentText, active && styles.segmentTextActive]} numberOfLines={1}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function CategoryBadge({ category }: { category?: string }) {
  if (!category) return null;
  const color = flightCategoryColor(category);
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={[styles.badgeText, { color }]}>{category.toUpperCase()}</Text>
    </View>
  );
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <View style={styles.errorBox}>
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <Card>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </Card>
  );
}

export function RawText({ text }: { text: string }) {
  return (
    <View style={styles.rawWrap}>
      <Text style={styles.rawText} selectable>
        {text}
      </Text>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Lightweight slider (no native dependency): tap or drag on a track.  */
/* ------------------------------------------------------------------ */

export function SliderRow({
  label,
  value,
  min,
  max,
  step = 100,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  const [trackWidth, setTrackWidth] = React.useState(1);

  const setFromX = (x: number) => {
    const ratio = Math.min(1, Math.max(0, x / trackWidth));
    const raw = min + ratio * (max - min);
    const stepped = Math.round(raw / step) * step;
    onChange(Math.min(max, Math.max(min, stepped)));
  };

  const pct = ((value - min) / (max - min)) * 100;

  return (
    <View style={styles.sliderWrap}>
      <View style={styles.sliderHeader}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Text style={styles.sliderValue}>
          {value.toLocaleString('en-US')} {unit}
        </Text>
      </View>
      <View
        style={styles.sliderTrackOuter}
        onLayout={(e) => {
          setTrackWidth(e.nativeEvent.layout.width);
        }}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={(e) => setFromX(e.nativeEvent.locationX)}
        onResponderMove={(e) => setFromX(e.nativeEvent.locationX)}>
        <View style={styles.sliderTrack}>
          <View style={[styles.sliderFill, { width: `${pct}%` }]} />
        </View>
        <View style={[styles.sliderThumb, { left: `${pct}%` }]} />
      </View>
      <View style={styles.sliderEnds}>
        <Text style={styles.sliderEndText}>
          {min.toLocaleString('en-US')}
        </Text>
        <Text style={styles.sliderEndText}>
          {max.toLocaleString('en-US')}
        </Text>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingRight: spacing.md,
    marginBottom: spacing.sm,
  },
  backBtnText: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '600' },
  screen: { flex: 1, backgroundColor: colors.bg },
  screenContent: { alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  screenInner: { width: '100%', maxWidth: CONTENT_MAX_WIDTH },
  titleBlock: { marginBottom: spacing.lg },
  titleEyebrow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  eyebrowText: { color: colors.amber, fontSize: 11, fontWeight: '800', letterSpacing: 2.4 },
  eyebrowLine: { flex: 1, height: 1, backgroundColor: colors.cardBorder, marginLeft: spacing.sm },
  title: { color: colors.text, fontSize: fontSize.title, fontWeight: '800', letterSpacing: -0.4 },
  subtitle: { color: colors.textDim, fontSize: fontSize.small, marginTop: 2 },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    color: colors.amber,
    fontSize: fontSize.caption,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: spacing.md,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingVertical: 5,
    gap: spacing.md,
  },
  dataLabel: { color: colors.textDim, fontSize: fontSize.small },
  dataValue: { color: colors.text, fontSize: fontSize.body, fontWeight: '600', textAlign: 'right', flexShrink: 1 },
  dataValueAccent: { color: colors.cyan },
  primaryBtn: {
    backgroundColor: colors.amber,
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#1A1206', fontSize: fontSize.body, fontWeight: '700' },
  ghostBtn: {
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 999,
    marginTop: spacing.sm,
    paddingVertical: 11,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  ghostBtnText: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '600' },
  ghostBtnDanger: { color: colors.red },
  btnDisabled: { opacity: 0.45 },
  btnPressed: { opacity: 0.75 },
  fieldWrap: { marginBottom: spacing.md },
  fieldLabel: {
    color: colors.textDim,
    fontSize: fontSize.caption,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  field: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    color: colors.text,
    fontSize: fontSize.body,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: 3,
    gap: 3,
  },
  segment: { flex: 1, borderRadius: radius.sm, paddingVertical: 9, alignItems: 'center', paddingHorizontal: 4 },
  segmentActive: { backgroundColor: colors.bgRaised, borderColor: colors.amberDim, borderWidth: 1 },
  segmentText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '600' },
  segmentTextActive: { color: colors.amber },
  badge: {
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: { fontSize: fontSize.caption, fontWeight: '800', letterSpacing: 1 },
  errorBox: {
    backgroundColor: colors.dangerBg,
    borderColor: colors.dangerBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorText: { color: '#FFB4AB', fontSize: fontSize.small, lineHeight: 20 },
  emptyTitle: { color: colors.text, fontSize: fontSize.large, fontWeight: '700', marginBottom: spacing.sm },
  emptyBody: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 21 },
  rawWrap: {
    backgroundColor: colors.inset,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  rawText: { color: colors.cyan, fontFamily: 'monospace', fontSize: 13, lineHeight: 19 },
  sliderWrap: { marginBottom: spacing.md },
  sliderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  sliderValue: { color: colors.amber, fontSize: fontSize.large, fontWeight: '700' },
  sliderTrackOuter: { height: 36, justifyContent: 'center' },
  sliderTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.bgRaised,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    overflow: 'hidden',
  },
  sliderFill: { height: '100%', backgroundColor: colors.amber },
  sliderThumb: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.amber,
    borderColor: '#1A1206',
    borderWidth: 2,
    marginLeft: -12,
    top: 6,
  },
  sliderEnds: { flexDirection: 'row', justifyContent: 'space-between' },
  sliderEndText: { color: colors.textFaint, fontSize: fontSize.caption },
});
