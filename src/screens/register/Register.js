import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  useColorScheme,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import RootLayout from '../../layout/RootLayout';
import CommonHeader from '../../components/CommonHeader';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {showToast} from '../../global/ShowToast';
// import APIKit from '../../global/APIKit';
import { storage, setKey } from '../../global/mmkvStorage/Storage';
import FormItem from '../../components/FormItem';
import SvgIcons from '../../assets/icons/SvgIcons';
import Loading from '../../components/Loading';

export default function Register() {
  const genderOptions = [
    {label: 'Male', value: 'male'},
    {label: 'Female', value: 'female'},
    {label: 'Other', value: 'other'},
  ];
  const [options, setOptions] = useState(
    genderOptions.map(i => ({
      title: i.label,
      value: i.value,
    })),
  );

  const initialState = [
    {
      type: 'text',
      title: 'Name',
      placeholder: 'Enter your full name',
      code: 'name',
      value: '',
    },
    {
      type: 'text',
      title: 'Username',
      placeholder: 'Enter your username',
      code: 'Username',
      value: '',
    },
    {
      type: 'text',
      title: 'Email Address',
      placeholder: 'Enter your email address',
      code: 'email',
      value: '',
    },
    {
      type: 'select',
      title: 'Gender',
      placeholder: 'Enter gender',
      code: 'gender',
      value: '',
      options: options,
    },
    {
      type: 'number',
      title: 'Mobile',
      placeholder: 'Enter your phone number',
      code: 'mobile',
      value: '',
    },
    {
      type: 'text',
      title: 'Password',
      placeholder: 'Create a password',
      code: 'password',
      value: '',
      secureText: 'password',
    },
    {
      type: 'text',
      title: 'Confirm Password',
      placeholder: 'Confirm password',
      code: 'confirmPasswod',
      value: '',
      secureText: 'password',
    },
  ];

  const [formState, setFormState] = useState(initialState);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const scheme = useColorScheme();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('male'); // default value
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    console.log(formState);
  }, [formState]);

  // Validation and registration handler
  const handleRegistration = async () => {
    setLoading(true);
    // Basic Validation
    if (
      !name ||
      !username ||
      !email ||
      !gender ||
      !password ||
      !confirmPassword
    ) {
      setLoading(false);
      showToast('Please fill all required fields.');
      return;
    }

    const allowedGenders = ['male', 'female', 'other'];
    if (!allowedGenders.includes(gender.toLowerCase())) {
      setLoading(false);
      showToast('Gender must be male, female, or other.');
      return;
    }

    if (password.length < 6) {
      setLoading(false);
      showToast('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setLoading(false);
      showToast('Passwords do not match.');
      return;
    }

    // Save registration data locally using MMKV
    const userData = {
      name,
      username,
      email,
      gender: gender.toLowerCase(),
      password,
      phone: phone ? Number(phone) : undefined,
    };
    try {
      setKey(`user_${username}`, JSON.stringify(userData));
      setLoading(false);
      showToast('Registration successful!');
      navigation.navigate('login');
    } catch (error) {
      setLoading(false);
      showToast('Failed to save registration. Please try again.');
    }
  };

  return (
    <RootLayout>
      <CommonHeader />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        <View style={styles.logoBox}>
          <View style={styles.iconCircle}>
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
                // color: scheme === 'dark' ? '#fff' : '#000',
                color: '#fff',
              },
            ]}>
            SkinSnap AI
          </Text>
          <Text style={styles.subtitle}>AI-Powered Skin Analysis</Text>
        </View>

        {/* Input Fields */}
        <View style={styles.form}>
          {formState.map((item, idx) => (
            <FormItem
              key={item.code}
              type={item.type}
              title={item.title}
              placeholder={item.placeholder}
              value={item.value}
              options={item.options}
              password={item.secureText}
              enabled={true}
              editable={true}
              onChangeData={(code, val) => {
                const updated = [...formState];
                updated[idx].value = val;
                setFormState(updated);
                // Sync with individual state for API
                if (item.code === 'name') setName(val);
                if (item.code === 'Username' || item.code === 'username')
                  setUsername(val);
                if (item.code === 'email') setEmail(val);
                if (item.code === 'gender') setGender(val);
                if (item.code === 'password') setPassword(val);
                if (item.code === 'confirmPasswod') setConfirmPassword(val);
                if (item.code === 'mobile' || item.code === 'phone')
                  setPhone(val);
              }}
              style={{marginBottom: 12}}
            />
          ))}
        </View>
        {/* Sign Up Button */}
        {loading ? (
          <View style={{width: '100%', alignItems: 'center', marginTop: 0}}>
            <Loading loading={loading} />
          </View>
        ) : (
          <TouchableOpacity
            onPress={handleRegistration}
            activeOpacity={0.85}
            style={{
              borderRadius: 8,
              width: '100%',
              marginTop: 30,
              overflow: 'hidden',
              shadowColor: '#3b82f6',
              shadowOffset: {width: 0, height: 4},
              shadowOpacity: 0.7,
              shadowRadius: 10,
              elevation: 5,
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              backgroundColor: 'transparent',
            }}>
            <LinearGradient
              colors={['#5C50D6', '#4C3FC9', '#3D33A8']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{
                width: '100%',
                alignItems: 'center',
                borderRadius: 8,
                paddingVertical: 12,
                justifyContent: 'center',
              }}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        <View
          style={{
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 20,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('login')}>
              <Text
                style={[
                  styles.loginLink,
                  {
                    // color: scheme === 'dark' ? '#fff' : '#444',
                    color: '#fff',
                  },
                ]}>
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    // backgroundColor: '#0A0F1C',
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 50,
  },
  logoBox: {
    alignItems: 'center',
    marginBottom: 30,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1C253B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: '#aaa',
    fontSize: 13,
    marginTop: 5
  },
  form: {
    marginTop: 10,
  },
  label: {
    color: '#ccc',
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#1A1F2E',
    padding: 12,
    borderRadius: 10,
    color: '#fff',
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
  signUpButton: {
    backgroundColor: '#7A5FFF',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 30,
    alignItems: 'center',
  },
  signUpText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  footerText: {
    color: '#aaa',
    fontSize: 14,
    textAlign: 'center',
  },
  loginLink: {
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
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
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
});
