import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const CircularPieChart = ({ 
  percentage = 0, 
  radius = 40, 
  strokeWidth = 10, 
  duration = 1000, 
  color = '#4dabf7', 
  delay = 0,
  textColor = '#FFFFFF',
  label = 'Overall'
}) => {
  // Animation value for the chart
  const animatedValue = useRef(new Animated.Value(0)).current;
  
  // Size calculations
  const size = radius * 2;
  const center = radius;
  const circumference = 2 * Math.PI * (radius - strokeWidth / 2);
  
  // Clean percentage (remove % if it exists)
  const cleanPercentage = String(percentage).replace('%', '');
  
  // Start animation on mount
  useEffect(() => {
    // Create a smoother animation sequence
    Animated.sequence([
      // Small delay before starting
      Animated.delay(delay),
      // Quick burst to 80% of the value
      Animated.timing(animatedValue, {
        toValue: parseFloat(cleanPercentage) / 100 * 0.8,
        duration: duration * 0.4,
        useNativeDriver: false,
        easing: Easing.out(Easing.cubic),
      }),
      // Slow down for the last 20%
      Animated.timing(animatedValue, {
        toValue: parseFloat(cleanPercentage) / 100,
        duration: duration * 0.6,
        useNativeDriver: false,
        easing: Easing.inOut(Easing.cubic),
      })
    ]).start();
  }, [cleanPercentage, duration, delay]);
  
  // Interpolate the animation value to create the stroke dash offset
  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  // Create animated stroke gradient colors
  const gradientColors = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.7, 1],
  });
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Background Circle */}
      <View style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: radius,
          borderWidth: strokeWidth,
          borderColor: 'rgba(255, 255, 255, 0.1)'
        }
      ]} />
      
      {/* Animated Progress */}
      <Animated.View
        style={[
          styles.progressCircle,
          {
            width: size,
            height: size,
            borderRadius: radius,
            borderWidth: strokeWidth,
            borderColor: 'transparent',
            transform: [{ rotate: '-90deg' }],
            shadowColor: color,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 5,
            elevation: 5,
          }
        ]}>
        <LinearGradient
          colors={[color, color + '80']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            StyleSheet.absoluteFill,
            { borderRadius: radius }
          ]}
        />
      </Animated.View>
      
      {/* Text in the center */}
      <View style={styles.textContainer}>
        <Text style={[styles.percentageText, { color: textColor }]}>
          {cleanPercentage}%
        </Text>
        <Text style={[styles.label, { color: textColor + '80' }]}>
          {label}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
  },
  progressCircle: {
    position: 'absolute',
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  textContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  percentageText: {
    fontSize: 16,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    opacity: 0.8,
  },
});

export default CircularPieChart;
