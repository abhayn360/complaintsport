import React, {useEffect, useCallback, useState} from 'react';
import {
  BackHandler,
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Vibration,
  useColorScheme,
  Image,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {clearSession, getUsername} from '../global/mmkvStorage/Storage';
import { useSelector } from 'react-redux';

const CommonHeader = React.memo(props => {
  const navigation = useNavigation();
  const [sideMenuVisible, setSideMenuVisible] = useState(false);
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [username, setUsername] = useState('');
  const scheme = useColorScheme();
  const state = useSelector(state => state);  
  console.log('Redux state:', state);

  useEffect(() => {
    const storedUsername = getUsername();
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const backFunction = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return true;
    }
    return false;
  }, [navigation]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      backFunction,
    );
    return () => subscription.remove();
  }, [backFunction]);

  const handleLogout = () => {
    clearSession();
    setLogoutConfirmVisible(false);
    navigation.reset({index: 0, routes: [{name: 'login'}]});
  };

  return (
    <>
      <View
        style={[
          styles.root,
          {
            shadowColor: '#222',
            shadowOpacity: 0.18,
          },
          props.style,
        ]}>
        <View style={styles.component}>
          <Icon
            name={props.arrowIcon ?? 'arrow-back-ios'}
            size={16}
            onPress={backFunction}
            color="#4dabf7"
            type="material-icons"
          />
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.title,
              {
                // color: scheme === 'dark' ? '#fff' : '#000',
                color: '#fff',
                fontSize: 18,
                fontWeight: '500',
              },
              props.titleStyle,
            ]}>
            {props.title}
          </Text>
        </View>

        <View style={styles.actionContainer}>
          {/* Profile Button - opens side menu */}
          <TouchableOpacity
            onPress={() => {
              Vibration.vibrate(30); 
              // setSideMenuVisible(true);
              navigation.navigate('profile');
            }}
            style={styles.actionBtn}>
            <LinearGradient
              colors={['#333446', '#00000020']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={styles.actionGradient}>
              <Image
                source={state?.profileImage?.image ? { uri: state.profileImage.image } : require('../assets/image/young_avatar.jpg')}
                style={styles.profileImage}
                // defaultSource={require('../assets/image/young_avatar.jpg')}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Side Menu Modal */}
      <Modal
        transparent
        visible={sideMenuVisible}
        animationType="fade"
        onRequestClose={() => setSideMenuVisible(false)}>
        <TouchableWithoutFeedback onPress={() => setSideMenuVisible(false)}>
          <View style={styles.fullScreenTouchable}>
            <View style={styles.sideMenuOverlay}>
              <View style={styles.sideMenuContainer}>
                {/* Menu Options in Column */}
                <View style={styles.sideMenuOptions}>
                  {/* History Option */}
                  <TouchableOpacity
                    style={[styles.sideMenuOption, styles.historyOption]}
                    onPress={() => {
                      setSideMenuVisible(false);
                      navigation.navigate('history');
                    }}>
                    <View style={styles.menuItemContent}>
                      <Icon
                        name="history"
                        size={18}
                        color="#64B5F6"
                        type="material-icons"
                      />
                      <Text style={[styles.sideMenuOptionText, {color: '#64B5F6', letterSpacing: 0.4}]}>History</Text>
                    </View>
                  </TouchableOpacity>
                  
                  {/* Logout Option */}
                  <TouchableOpacity
                    style={styles.sideMenuOption}
                    onPress={() => {
                      Vibration.vibrate(30);
                      setSideMenuVisible(false);
                      setLogoutConfirmVisible(true);
                    }}>
                    <View style={styles.menuItemContent}>
                      <Icon
                        name="logout"
                        size={18}
                        color="#FF5252"
                        type="material-icons"
                      />
                      <Text style={[styles.sideMenuOptionText, {color: '#FF5252', letterSpacing: 0.4}]}>Logout</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      
      {/* Logout Confirmation Modal */}
      <Modal
        transparent
        visible={logoutConfirmVisible}
        animationType="fade"
        onRequestClose={() => setLogoutConfirmVisible(false)}>
        <TouchableWithoutFeedback onPress={() => setLogoutConfirmVisible(false)}>
          <View style={styles.fullScreenTouchable}>
            <View style={styles.modalOverlay}>
              <View style={styles.modalContainer}>
                <Text style={[styles.modalTitle, { color: '#fff' }]}> 
                  Logout
                </Text>
                <Text style={[styles.modalMessage, { color: '#D1D5DB' }]}> 
                  Are you sure you want to logout?
                </Text>
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, {backgroundColor: '#374151'}]}
                    onPress={() => setLogoutConfirmVisible(false)}>
                    <Text style={styles.modalButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, {backgroundColor: '#EF4444'}]}
                    onPress={() => {
                      Vibration.vibrate(40);
                      handleLogout();
                    }}>
                    <Text style={styles.modalButtonText}>Logout</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
});

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 10,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
    elevation: 5,
  },
  component: {
    flexDirection: 'row',
    alignItems: 'center',
    left: 8,
  },
  title: {
    fontSize: 18,
    marginLeft: 10,
    maxWidth: 220,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    right: 1,
  },
  actionBtn: {
    marginHorizontal: 5,
    marginRight: 6,
    elevation: 3,
  },
  actionGradient: {
    borderRadius: 20,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    width: 34,
    height: 34,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
  },
  profileImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  profileImageLarge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 5,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,0,0,0.3)',
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
    color: '#fff',
  },
  profileFormContainer: {
    marginTop: 10,
    width: '100%',
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  formLabel: {
    color: '#D1D5DB',
    fontSize: 14,
  },
  formValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  historyContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 10,
  },
  historyText: {
    color: '#D1D5DB',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  historyEmptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  historyEmptyStateText: {
    color: '#D1D5DB',
    fontSize: 14,
    marginTop: 10,
  },
  // Side Menu Styles
  fullScreenTouchable: {
    flex: 1,
    width: '100%',
    height: '100%',
    // backgroundColor: 'rgba(0, 0, 0, 0.5)', // semi-transparent background
  },
  sideMenuOverlay: {
    // flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  sideMenuContainer: {
    width: 160,
    backgroundColor: '#00000090',
    borderRadius: 8,
    borderTopRightRadius: 0,
    padding: 10,
    paddingTop: 15,
    paddingBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 10,
    marginTop: 20, // Position below the header
    marginRight: 20,
    borderLeftWidth: 1,
    borderLeftColor: '#4dabf7',
  },
  sideMenuOptions: {
    marginTop: 5,
    width: '100%',
  },
  sideMenuOption: {
    width: '100%',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 8,
    // backgroundColor: 'rgba(255,255,255,0.05)',
  },
  historyOption: {
    borderBottomWidth: 0.4,
    borderBottomColor: '#cccccc60',
    paddingBottom: 12,
    // marginBottom: 12,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sideMenuOptionText: {
    color: '#fff',
    fontSize: 13,
    marginLeft: 8,
    fontWeight: '500',
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000AA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#1F2937',
    borderRadius: 10,
    padding: 20,
    paddingTop: 25,
    paddingBottom: 25,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 15,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: '5%',
  },
  modalButton: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: '500',
  },
});

export default CommonHeader;
