import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, useColorScheme, StyleSheet, Easing } from 'react-native';
import Svg, { Circle, LinearGradient, Defs, Stop } from 'react-native-svg';

// Props: percent (0-100), size, strokeWidth, color, bgColor, label, duration, delay
export default function CircularPieBar({ 
  percent = 0, 
  size = 38, 
  strokeWidth = 6, 
  color = '#4dabf7', 
  bgColor = 'rgba(255, 255, 255, 0.1)', 
  label = 'Overall', 
  fontColor = '#FFFFFF',
  duration = 1000,
  delay = 0
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const animated = useRef(new Animated.Value(0)).current;
  const scheme = useColorScheme();
  
  // Clean percentage (remove % if it exists and round to at most 1 decimal place)
  const cleanPercent = String(percent).replace('%', '');
  const percentValue = parseFloat(cleanPercent);
  // Round to 1 decimal place if needed, or to integer if the decimal is 0
  const displayPercent = percentValue % 1 === 0 ? 
    Math.round(percentValue) : 
    Math.round(percentValue * 10) / 10;
  
  useEffect(() => {
    // Reset animation value when percent changes
    animated.setValue(0);
    
    // Create a smoother animation sequence
    Animated.sequence([
      // Small delay before starting
      Animated.delay(delay),
      // Quick burst to 70% of the value
      Animated.timing(animated, {
        toValue: percentValue * 0.7,
        duration: duration * 0.3,
        useNativeDriver: false,
        easing: Easing.cubicOut,
      }),
      // Slow down for the last 30%
      Animated.timing(animated, {
        toValue: percentValue,
        duration: duration * 0.7,
        useNativeDriver: false,
        easing: Easing.cubicInOut,
      })
    ]).start();
  }, [percentValue, duration, delay, animated]);

  const animatedStrokeDashoffset = animated.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Add gradient definitions */}
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity="1" />
            <Stop offset="1" stopColor={`${color}80`} stopOpacity="0.8" />
          </LinearGradient>
        </Defs>
        
        {/* Background Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Animated Progress Circle */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#grad)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference},${circumference}`}
          strokeDashoffset={animatedStrokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      
      {/* Center Text */}
      <View style={styles.textContainer}>
        <Animated.Text style={[styles.percentageText, { 
          color: fontColor, 
          fontSize: Math.min(size * 0.22, radius * 0.8) 
        }]}>
          {/* {animated.interpolate({
            inputRange: [0, 100],
            outputRange: [0, percentValue],
            extrapolate: 'clamp',
          }).interpolate({
            inputRange: [0, 100],
            outputRange: [0, 100],
            extrapolate: 'clamp',
          }).interpolate({
            inputRange: [0, 100],
            outputRange: ['0', `${displayPercent}`],
          })} */}
          <Text style={{
            fontSize: Math.min(size * 0.18, radius * 0.7),
          }}>{`${displayPercent}%`}</Text>
        </Animated.Text>
        {/* {label ? <Text style={[
          styles.label, 
          { 
            color: `${fontColor}80`, 
            fontSize: Math.min(size * 0.16, radius * 0.6) 
          }
        ]}>{label}</Text> : null} */}
      </View>
    </View>
  );
}

// Animated SVG Circle
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  textContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    borderRadius: 100, // Make sure this is large enough
  },
  percentageText: {
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    textAlign: 'center',
    includeFontPadding: false,
  },
  label: {
    fontWeight: '500',
    opacity: 0.8,
    marginTop: 1,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
