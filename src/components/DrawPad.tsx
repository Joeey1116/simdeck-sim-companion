import React, { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { DrawStroke } from '../lib/types';
import { colors } from '../theme';

/**
 * Freehand drawing surface for the Scratchpad.
 *
 * Strokes are captured with the RN responder system (touch on native —
 * finger or Apple Pencil — and mouse/pen on web, where RNW maps
 * pointer input onto the same responder events) and rendered as SVG
 * paths. Points are stored NORMALIZED (0..1 of the canvas), so a
 * drawing survives rotation and screen-size changes; the visible size
 * is measured with onLayout and used to denormalize at render.
 *
 * Scroll behavior: the canvas claims the touch (it never lets the
 * parent ScrollView steal it mid-stroke), which is what you want while
 * writing — the full-screen mode in the Scratchpad is the big writing
 * surface. Erase strokes are painted in the background color (simple,
 * robust across renderers — no mask needed).
 */

function toPath(points: { x: number; y: number }[], w: number, h: number): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    const p = points[0];
    return `M ${p.x * w} ${p.y * h} L ${p.x * w + 0.1} ${p.y * h + 0.1}`;
  }
  return points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(p.x * w).toFixed(1)} ${(p.y * h).toFixed(1)}`)
    .join(' ');
}

export interface DrawPadProps {
  strokes: DrawStroke[];
  /** 'pen' with width, or 'erase'. */
  tool: { kind: 'pen'; width: number } | { kind: 'erase' };
  onStrokeEnd: (stroke: DrawStroke) => void;
  height?: number;
  flex?: boolean;
}

export function DrawPad({ strokes, tool, onStrokeEnd, height = 260, flex = false }: DrawPadProps) {
  const [size, setSize] = useState({ w: 1, h: 1 });
  const [current, setCurrent] = useState<{ x: number; y: number }[]>([]);
  const currentRef = useRef<{ x: number; y: number }[]>([]);
  const drawing = useRef(false);

  const pointFromEvent = (e: { nativeEvent: { locationX: number; locationY: number } }) => ({
    x: Math.min(1, Math.max(0, e.nativeEvent.locationX / size.w)),
    y: Math.min(1, Math.max(0, e.nativeEvent.locationY / size.h)),
  });

  const strokeWidth = tool.kind === 'erase' ? 22 : tool.width;
  const strokeColor = tool.kind === 'erase' ? colors.inset : colors.text;

  return (
    <View
      style={[styles.canvas, flex ? styles.canvasFlex : { height }]}
      onLayout={(e) => {
        const { width, height: hh } = e.nativeEvent.layout;
        if (width > 0 && hh > 0) setSize({ w: width, h: hh });
      }}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={(e) => {
        drawing.current = true;
        const p = pointFromEvent(e);
        currentRef.current = [p];
        setCurrent([p]);
      }}
      onResponderMove={(e) => {
        if (!drawing.current) return;
        const p = pointFromEvent(e);
        const last = currentRef.current[currentRef.current.length - 1];
        // Skip points too close to the last one — keeps stroke data small.
        if (last && Math.abs(last.x - p.x) < 0.0015 && Math.abs(last.y - p.y) < 0.0015) return;
        currentRef.current = [...currentRef.current, p];
        setCurrent(currentRef.current);
      }}
      onResponderRelease={() => {
        if (!drawing.current) return;
        drawing.current = false;
        if (currentRef.current.length > 0) {
          onStrokeEnd({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            points: currentRef.current,
            width: strokeWidth,
            erase: tool.kind === 'erase',
          });
        }
        currentRef.current = [];
        setCurrent([]);
      }}
      onResponderTerminate={() => {
        drawing.current = false;
        currentRef.current = [];
        setCurrent([]);
      }}>
      <Svg width="100%" height="100%">
        {strokes.map((s) => (
          <Path
            key={s.id}
            d={toPath(s.points, size.w, size.h)}
            stroke={s.erase ? colors.inset : colors.text}
            strokeWidth={s.width}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        ))}
        {current.length > 0 ? (
          <Path
            d={toPath(current, size.w, size.h)}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        ) : null}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
    // Web: stop the browser from turning a drawing drag into a scroll
    // or a text selection. RNW maps this to touch-action: none.
    touchAction: 'none',
    userSelect: 'none',
  } as object,
  canvasFlex: { flex: 1 },
});
