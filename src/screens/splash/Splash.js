import React, {useEffect} from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Image,
  StatusBar,
  useColorScheme,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {getUsername} from '../../global/mmkvStorage/Storage';

export default function Splash() {
  const navigation = useNavigation();
  const colorScheme = useColorScheme(); // light | dark
  const isDark = colorScheme === 'dark';

  const scaleAnim = React.useRef(new Animated.Value(0.7)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;
  const iconTranslateY = React.useRef(new Animated.Value(0)).current;
  const textTranslateY = React.useRef(new Animated.Value(60)).current;
  const textOpacity = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      Animated.parallel([
        Animated.timing(iconTranslateY, {
          toValue: -60,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslateY, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]).start();
    });

    const timer = setTimeout(() => {
      const username = getUsername();
      if (username) {
        navigation.replace('main');
      } else {
        navigation.replace('login');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{flex: 1}}>
      <StatusBar
        // barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={'#0A0F1C'}
      />
      <View style={[styles.container, {backgroundColor: '#0A0F1C'}]}>
          <SplashContent
            scaleAnim={scaleAnim}
            opacityAnim={opacityAnim}
            iconTranslateY={iconTranslateY}
            textTranslateY={textTranslateY}
            textOpacity={textOpacity}
          />
        </View>
      {/* {isDark ? (
        
      ) : (
        <LinearGradient
          colors={['#fff', '#FAF7F3', '#FAF7F3', '#fff']}
          style={styles.container}>
          <SplashContent
            scaleAnim={scaleAnim}
            opacityAnim={opacityAnim}
            iconTranslateY={iconTranslateY}
            textTranslateY={textTranslateY}
            textOpacity={textOpacity}
          />
        </LinearGradient>
      )} */}
    </View>
  );
}

function SplashContent({
  scaleAnim,
  opacityAnim,
  iconTranslateY,
  textTranslateY,
  textOpacity,
}) {
  const colorScheme = useColorScheme(); // light | dark
  const isDark = colorScheme === 'dark';
  return (
    <>
      {/* Logo + Animated Circle */}
      <Animated.View
        style={[
          styles.logoCircle,
          {
            transform: [{scale: scaleAnim}, {translateY: iconTranslateY}],
            opacity: opacityAnim,
          },
        ]}>
        <View style={styles.logoImageWrapper}>
          <Image
            source={require('../../assets/image/transparent-logo.png')}
            style={styles.logoImage}
          />
        </View>
      </Animated.View>

      {/* Animated Text */}
      <Animated.View
        style={{
          position: 'absolute',
          top: '51%',
          left: 0,
          right: 0,
          alignItems: 'center',
          opacity: textOpacity,
          transform: [{translateY: textTranslateY}],
        }}>
        <Animated.Text
          style={[
            styles.titleText,
            {
              // color: isDark ? '#fff' : '#000', // text color auto-adjusted via parent background
              color:'#fff', // text color auto-adjusted via parent background
            },
          ]}>
          SkinSnap AI
        </Animated.Text>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(17, 24, 39, 1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: '#3b82f6',
  },
  titleText: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 10,
  },
  logoImageWrapper: {
    width: 90,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 16,
  },
  logoImage: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },
});
