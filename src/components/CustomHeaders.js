import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated, Easing} from 'react-native';
import SvgIcons from '../assets/icons/SvgIcons';

export default function CustomHeaders(props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const colorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 0.75,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true, // <-- Set this to true
          }),
        ]),
        Animated.sequence([
          Animated.timing(colorAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true, // <-- Set this to true
          }),
          Animated.timing(colorAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true, // <-- Set this to true
          }),
        ]),
      ]),
    ).start();
  }, []);

  const dotColor = colorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#FFA500', '#FFA50090'], // Orange to light-orange
  });

  return (
    <View style={styles.navbar}>
      <View>
        <View style={{alignItems: 'flex-start'}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{flexDirection: 'row'}}>
              <SvgIcons icon="react-native" size={24} />
              <Text style={styles.logoText}>MedAI Diagnostics</Text>
            </View>
          </View>
          <View style={{marginTop: 2}}>
            <Text style={styles.subtitle}>
              Advanced Medical Intelligence Platform
            </Text>
          </View>
        </View>

        <View style={{marginTop: 5}} />
      </View>

      <View style={styles.statusIndicator}>
        <Animated.View
          style={[
            styles.dot,
            {
              transform: [{scale: scaleAnim}],
              backgroundColor: dotColor,
            },
          ]}
        />
        <Text style={styles.statusText}>Ready</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    paddingTop: 20,
    backgroundColor: '#0c0e1a',
    borderBottomWidth: 0.28,
    borderBottomColor: '#cccccc90'
  },
  logoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  subtitle: {
    color: '#888',
    fontSize: 11,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 24,
    backgroundColor: '#1f2937',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  statusText: {
    color: '#ccc',
    marginHorizontal: 3,
    bottom: 0.5,
    fontSize: 13
  },
});

