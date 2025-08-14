import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

const GradientText = ({text, colors, fontSize = 32, fontWeight = 'bold'}) => (
  <MaskedView
    maskElement={
      <Text style={[styles.maskedText, {fontSize, fontWeight}]}>
        {text}
      </Text>
    }>
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      colors={colors}>
      <Text style={[styles.gradientText, {fontSize, fontWeight}]}>
        {text}
      </Text>
    </LinearGradient>
  </MaskedView>
);

export default function GradientHeader() {
  return (
    <View style={styles.container}>
      <GradientText
        text="Get instant skin"
        colors={['#60a5fa', '#a78bfa', '#6366f1']}
      />
      <GradientText
        text="insights"
        colors={['#60a5fa', '#a78bfa', '#6366f1']}
      />
      <GradientText
        text="with just one click"
        colors={['#f5f5f5', '#ffffff']}
        fontSize={24}
        fontWeight="600"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  maskedText: {
    backgroundColor: 'transparent',
  },
  gradientText: {
    opacity: 0,
  },
});
