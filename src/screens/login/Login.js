import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  ScrollView,
  useColorScheme,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; // for eye icon
import LinearGradient from 'react-native-linear-gradient';
import RootLayout from '../../layout/RootLayout';
import Loading from '../../components/Loading';
import { storeUsername, getUsername, setToken, getKey } from '../../global/mmkvStorage/Storage';
import { showToast } from '../../global/ShowToast';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const scheme = useColorScheme();

  const handleLogin = async () => {
    if (!username || !password) {
      showToast('Please enter both username and password');
      return;
    }

    setLoading(true);
    try {
      // Retrieve user data from MMKV
      const userDataStr = getKey(`user_${username}`);
      if (!userDataStr) {
        setLoading(false);
        showToast('User not found');
        return;
      }
      const userData = JSON.parse(userDataStr);
      if (userData.password !== password) {
        setLoading(false);
        showToast('Invalid credentials');
        return;
      }
      // Optionally store username for session
      storeUsername(username);
      setLoading(false);
      showToast('Login successful!');
      navigation.navigate('main');
    } catch (error) {
      setLoading(false);
      showToast('Login failed. Please try again.');
    }
  };

  return (
    <RootLayout>
      <ScrollView contentContainerStyle={{flexGrow: 1, paddingBottom: 40}}>
        <View style={{flex: 1, marginHorizontal: 25, marginTop: '35%'}}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <View style={styles.logoImageWrapper}>
                <Image
                  source={require('../../assets/image/transparent-logo.png')}
                  style={styles.logoImage}
                />
              </View>
            </View>
            <Text
              style={[
                styles.logoText,
                {
                  // color: scheme === 'dark' ? '#fff' : '#000',
                  color: '#fff',
                },
              ]}>
                SkinSnap AI
            </Text>
            <Text style={styles.subTitle}>AI-Powered Skin Analysis</Text>
          </View>

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <Text
              style={[
                styles.label,
                {
                  // color: scheme === 'dark' ? '#e0d6d6ff' : '#444',
                  color: '#e0d6d6ff',
                },
              ]}>
              Username
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  // color: scheme === 'dark' ? '#fff' : '#444',
                  color: '#fff',
                },
              ]}
              placeholder="Enter your username"
              placeholderTextColor="#888"
              value={username}
              onChangeText={setUsername}
            />

            <View style={{marginTop: 10}}>
              <Text
                style={[
                  styles.label,
                  // {color: scheme === 'dark' ? '#fff' : '#444'},
                  {color:'#fff'},
                ]}>
                Password
              </Text>
              <View style={styles.passwordWrapper}>
                <TextInput
                  style={[
                    styles.input,
                    {
                      // color: scheme === 'dark' ? '#fff' : '#444',
                      color: '#fff',
                    },
                  ]}
                  placeholder="Enter your password"
                  placeholderTextColor="#888"
                  secureTextEntry={!passwordVisible}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setPasswordVisible(!passwordVisible)}>
                  <Icon
                    name={passwordVisible ? 'eye' : 'eye-off'}
                    size={18}
                    color="#ccc"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate('forgot-password')}>
              <Text
                style={[
                  styles.forgotPassword,
                  {
                    // color: scheme === 'dark' ? '#fff' : '#444',
                    color: '#fff',
                  },
                ]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}

          {loading ? (
            <View style={{marginTop: 30}}>
              <Loading loading={true} />
            </View>
          ) : (
            <TouchableOpacity
              onPress={handleLogin}
              activeOpacity={0.85}
              style={{
                borderRadius: 8,
                width: '100%',
                marginTop: 30,
                overflow: 'hidden',
                // shadowColor: '#3b82f6',
                shadowOffset: {width: 0, height: 4},
                shadowOpacity: 0.7,
                shadowRadius: 10,
                // padding: 15,
                elevation: 5,
                // backgroundColor: '#4C3FC9'
              }}>
              <LinearGradient
                colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
                locations={[0, 0.5, 1]} // Adjust how fast each color blends                
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={{
                  width: '100%',
                  paddingVertical: 14,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 8,
                }}>
                <Text style={styles.signInText}>Log In</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}

          <View style={{alignItems: 'center'}}>
            <Text style={styles.footerText}>
              Don’t have an account?{' '}
              <TouchableOpacity onPress={() => navigation.navigate('register')}>
                <Text
                  style={[
                    styles.signUpText,
                    {
                      // color: scheme === 'dark' ? '#fff' : '#000',
                      color: '#fff',
                    },
                  ]}>
                  Sign Up
                </Text>
              </TouchableOpacity>
            </Text>
          </View>
        </View>
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(17, 24, 39, 1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: '#3b82f6',
    width: 80,
    height: 80,
  },
  logoImageWrapper: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 16,
  },
  logoImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  logoIcon: {
    fontSize: 30,
  },
  logoText: {
    fontSize: 32,
    marginTop: 10,
    fontWeight: '600',
  },
  subTitle: {
    color: 'gray',
    fontSize: 16,
    marginTop: 5,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 5,
  },
  label: {
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#70809020',
    padding: 12,
    borderRadius: 8,
    paddingRight: 40,
  },
  passwordWrapper: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
    top: 14,
  },
  forgotPassword: {
    textAlign: 'right',
    marginTop: 6,
    fontSize: 12,
  },
  signInButton: {
    borderRadius: 8,
    width: '100%',
    marginTop: 30,
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 5,
  },
  signInText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  orText: {
    color: '#888',
    marginVertical: 20,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 20,
  },
  socialButton: {
    backgroundColor: '#1f1f1f',
    padding: 14,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  socialIcon: {
    fontSize: 18,
    color: '#fff',
  },
  footerText: {
    color: '#888',
    marginTop: 20,
  },
  signUpText: {
    fontWeight: 'bold',
    top: 5,
  },
});
