import React, {useEffect, useRef} from 'react';
import {Text, Animated, StyleSheet, View, Easing} from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

export default function ShimmerText({text, style}) {
  const shimmerAnim = useRef(new Animated.Value(-150)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 300,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  return (
    <View style={{position: 'relative', overflow: 'hidden'}}>
      {/* Base Text */}
      <Text style={style}>{text}</Text>

      {/* Shimmer Mask Overlay */}
      <MaskedView
        style={StyleSheet.absoluteFill}
        maskElement={
          <Text style={[style, {backgroundColor: 'transparent'}]}>{text}</Text>
        }>
        <Animated.View
          style={{
            flex: 1,
            transform: [{translateX: shimmerAnim}],
          }}>
          <LinearGradient
            colors={['transparent', 'rgba(255,255,255,0.8)', 'transparent']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={{width: 120, height: '100%'}}
          />
        </Animated.View>
      </MaskedView>
    </View>
  );
}
