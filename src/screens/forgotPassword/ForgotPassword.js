import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  useColorScheme,
} from 'react-native';
import RootLayout from '../../layout/RootLayout';
import {Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Loading from '../../components/Loading';
import CommonHeader from '../../components/CommonHeader';
import { showToast } from '../../global/ShowToast';
import APIKit from '../../global/APIKit';
import { useNavigation } from '@react-navigation/native';

export default function ForgotPassword() {
  const [username, setUsername] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const codeRefs = React.useRef([null, null, null, null, null, null]);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const scheme = useColorScheme();

  // Function to verify OTP
  const verifyOtp = async otp => {
    try {
      const response = await APIKit.post('/check-otp', {
        username: username,
        otp: otp,
      });
      console.log('verify otpppppp', response);
      if (response.status) {
        setShowPasswordForm(true);
      } else if (response?.code === 1008) {
        showToast('OTP Expired');
      } else {
        showToast('Invalid OTP'); 4
      }
    } catch (error) {
      showToast(error?.data?.description);
    }
  };

  // Handle code input change and auto-focus next
  const handleCodeChange = (val, idx) => {
    const newCode = [...code];
    newCode[idx] = val.replace(/[^0-9a-zA-Z]/g, '').slice(0, 1);
    setCode(newCode);
    if (val && idx < 5) {
      codeRefs.current[idx + 1]?.focus();
    }
    if (!val && idx > 0) {
      codeRefs.current[idx - 1]?.focus();
    }
    // If all digits filled, verify OTP
    if (idx === 5 && val && newCode.every(d => d.length === 1)) {
      const otp = newCode.join('');
      verifyOtp(otp);
    }
  };

  // Function to send verification code
  const handleSendVerificationCode = async () => {
    setLoading(true);
    try {
      const response = await APIKit.post('/forgot-password', {
        username: username,
      });
      console.log('verification code response', response);
      if (response?.data?.code === 1006) {
        setLoading(false);
        showToast('No such user.');
      } else {
        setShowCodeInput(true);
      }
    } catch (error) {
      console.log('ERROR', error);
      setLoading(false);
      showToast(error?.data?.description);
    }
  };

  // Function to change password
  const handleChangePassword = async () => {
    setLoading(true);
    const otp = code.join('');
    const payload = {
      username: username,
      otp: otp,
      newPassword: newPassword,
      confirmNewPassword: confirmPassword,
    };
    console.log('payloaddddd', payload);
    try {
      const response = await APIKit.post('/change-password', payload);
      console.log('change password', response);
      if (response.status) {
        setLoading(false);
        showToast('Password changed successfully!');
        navigation.navigate('login');
      } else {
        setLoading(false);
        showToast('Failed to change password.');
      }
    } catch (error) {
      setLoading(false);
      showToast(error?.data?.description);
    }
  };

  return (
    <RootLayout>
      <CommonHeader />
      <View style={styles.container}>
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
            styles.title,
            {
              // color: scheme === 'dark' ? '#FFFFFF' : '#000',
              color: '#FFFFFF',
            },
          ]}>
          SkinSnap AI
        </Text>
        <Text style={styles.subtitle}>AI-Powered Skin Analysis</Text>
        <Text
          style={[
            styles.heading,
            {
              // color: scheme === 'dark' ? '#FFFFFF' : '#000',
              color: '#FFFFFF',
            },
          ]}>
          Forgot Password?
        </Text>
        <Text
          style={[
            styles.description,
            {
              // color: scheme === 'dark' ? '#CBD5E1' : '#444',
              color: '#CBD5E1',
            },
          ]}>
          {showPasswordForm
            ? 'Enter your new password'
            : showCodeInput
            ? 'Enter the 6-digit verification code sent to your email.'
            : "Enter your email address and we'll send you a link to reset your password."}
        </Text>

        {!showCodeInput ? (
          <>
            <View style={styles.inputWrapper}>
              {/* <Text style={styles.label}>Username</Text> */}
              <View
                style={[
                  styles.inputContainer,
                  {
                    backgroundColor:
                      // scheme === 'dark' ? '#1E293B' : '#cccccc70',
                      '#1E293B',
                    borderRadius: 6,
                  },
                ]}>
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: '#ccc',
                    },
                  ]}
                  placeholder="Enter your username"
                  placeholderTextColor="#94A3B8"
                  value={username}
                  onChangeText={setUsername}
                  keyboardType="email-address"
                />
              </View>
            </View>
            {loading ? (
              <View
                style={{
                  width: '100%',
                  alignItems: 'center',
                  marginBottom: 24,
                  marginTop: 5,
                }}>
                <Loading loading={loading} />
              </View>
            ) : (
              <TouchableOpacity
                style={[styles.buttonWrapper, {paddingVertical: 0}]}
                onPress={handleSendVerificationCode}
                activeOpacity={0.85}>
                <LinearGradient
                  colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    borderRadius: 8,
                    paddingVertical: 14,
                  }}>
                  <Text style={styles.buttonText}>Send Verification Code</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </>
        ) : (
          <>
            {!showPasswordForm ? (
              <View style={styles.codeInputRow}>
                {code.map((digit, idx) => (
                  <TextInput
                    key={idx}
                    ref={ref => (codeRefs.current[idx] = ref)}
                    style={[
                      styles.codeInput,
                      {
                        // backgroundColor: scheme === 'dark' ? '#1E293B' : '#fff',
                        // color: scheme === 'dark' ? '#fff' : '#444',
                        backgroundColor: '#1E293B',
                        color: '#fff',
                      },
                    ]}
                    value={digit}
                    onChangeText={val => handleCodeChange(val, idx)}
                    keyboardType="number-pad"
                    maxLength={1}
                    autoFocus={idx === 0}
                    returnKeyType="next"
                  />
                ))}
              </View>
            ) : (
              <View style={{width: '100%', marginTop: 10}}>
                <View style={styles.inputWrapper}>
                  <Text style={styles.label}>New Password</Text>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={[
                        styles.input,
                        {
                          color: '#ccc',
                        },
                      ]}
                      placeholder="Enter new password"
                      placeholderTextColor="#94A3B8"
                      value={newPassword}
                      onChangeText={setNewPassword}
                      secureTextEntry
                    />
                  </View>
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.label}>Re-enter New Password</Text>
                  <View
                    style={[
                      styles.inputContainer,
                      {
                        backgroundColor:
                          // scheme === 'dark' ? '#1E293B' : '#cccccc90',
                          '#1E293B',
                      },
                    ]}>
                    <TextInput
                      style={[
                        styles.input,
                        {
                          // color: scheme === 'dark' ? '#FFFFFF' : '#444',
                          color: '#FFFFFF',
                        },
                      ]}
                      placeholder="Re-enter new password"
                      placeholderTextColor="#94A3B8"
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      secureTextEntry
                    />
                  </View>
                </View>
                {loading ? (
                  <View
                    style={{
                      width: '100%',
                      alignItems: 'center',
                      marginBottom: 24,
                      marginTop: 5,
                    }}>
                    <Loading loading={loading} />
                  </View>
                ) : (
                  <TouchableOpacity
                    style={[
                      styles.buttonWrapper,
                      {backgroundColor: 'transparent', paddingVertical: 0},
                    ]}
                    onPress={handleChangePassword}
                    activeOpacity={0.85}>
                    <LinearGradient
                      colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      style={{
                        width: '100%',
                        alignItems: 'center',
                        borderRadius: 8,
                        paddingVertical: 14,
                      }}>
                      <Text style={styles.buttonText}>Reset Password</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </>
        )}

        <View
          style={{
            alignItems: 'center',
            marginTop: 8,
            flexDirection: 'row',
            justifyContent: 'center',
          }}>
          <Text style={styles.footerText}>Remember your password? </Text>

          <TouchableOpacity onPress={() => navigation.navigate('login')}>
            <Text
              style={[
                styles.logInLink,
                {
                  // color: scheme === 'dark' ? '#fff' : '#000',
                  color: '#fff',
                },
              ]}>
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  codeInputRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
    gap: 10,
  },
  codeInput: {
    width: 40,
    height: 48,
    borderRadius: 8,
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    borderWidth: 1.5,
    borderColor: '#3b82f6',
    marginHorizontal: 4,
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 40, 
    alignItems: 'center',
    // justifyContent: 'center'
    marginTop: '15%'
  },
  logo: {
    fontSize: 32,
    marginBottom: 10,
  },
  logoCircle: {
    // width: 70,
    // height: 70,
    // borderRadius: 35,
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(17, 24, 39, 1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: '#3b82f6',
  },
  logoIcon: {
    fontSize: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 30,
    marginTop: 5,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 30,
    bottom: 3
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 13,
    marginBottom: 8,
  },
  inputContainer: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  input: {
    fontSize: 14,
  },
  buttonWrapper: {
    width: '100%',
    marginBottom: 24,
    shadowColor: '#3B82F6',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    elevation: 5,
    marginTop: 5,
    paddingVertical: 14,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    alignItems: 'center',
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 13,
  },
  logInLink: {
    fontWeight: 'bold',
    fontSize: 15,
    marginHorizontal: 2,
  },
  logoImageWrapper: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    // overflow: 'hidden',
    borderRadius: 16,
  },
  logoImage: {
    width: 75,
    height: 75,
    resizeMode: 'contain',
  },
});
