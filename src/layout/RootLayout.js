import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  useColorScheme,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function RootLayout({children, loading = false}) {
  const gradientColors = [
    'rgba(1, 1, 1, 1)',
    'rgba(17, 24, 39, 1)',
    'rgba(15, 23, 42, 1)',
    'rgba(0, 0, 0, 1)',
  ];

  const gradientLocations = [0, 0.4, 0.7, 1];
  const statusBarStyle = 'light-content';
  const statusBarBg = '#0c0e1a';

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle={statusBarStyle} backgroundColor={statusBarBg} />
      <View style={styles.container}>
        {/* 🎨 Gradient Overlay */}
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={gradientColors}
          locations={gradientLocations}
          style={StyleSheet.absoluteFill}
        />
        {/* 🧱 Main Content */}
        <View style={styles.inner}>{children}</View>
        {/* 🔄 Global Loading Overlay */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0c0e1a',
  },
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#000',
  },
  inner: {
    flex: 1,
  },
});
