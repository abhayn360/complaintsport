import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import APIKit from '../../global/APIKit';
import LogoutModal from '../../components/LogoutModal';
import EditProfileModal from './components/EditProfileModal';
import {clearSession} from '../../global/mmkvStorage/Storage';
import {profileImageSlice} from '../../store/Slices';
import {useDispatch} from 'react-redux';
import RootLayout from '../../layout/RootLayout';
import CommonHeader from '../../components/CommonHeader';
import {DeleteIcon} from '../../assets/icons/SvgIcons';

const primaryColor = '#4dabf7';
const textColor = '#fff';

// Your existing menu list
const profilemenuList = [
  {name: 'Change Password', icon: 'lock', path: 'change-password'},
  {name: 'History', icon: 'history', path: 'history'},
];

export default function Profile() {
  const navigation = useNavigation();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    getProfileData();
  }, []);

  const getProfileData = async (isRefresh = false) => {
    try {
      if (!isRefresh) setLoading(true);
      const response = await APIKit.get('/view-profile');
      if (response?.status) {
        setLoading(false);
        const d = response.data.profileData;
        const data = {
          username: d?.username,
          fullname: d?.name,
          email: d?.email,
          phone: d?.phone,
          gender: d?.gender,
          location: d?.location,
          website: d?.website,
          profileImage: d?.profilePicture,
        };
        setProfileData(data);
        dispatch(profileImageSlice.actions.setProfileImage(d?.profilePicture || ''));
      } else {
        throw new Error('Network error or token expired');
      }
    } catch (err) {
      setLoading(false);
      if (err?.response?.status === 401) {
        // Token expired, handle logout or refresh
        await clearSession();
        navigation.reset({index: 0, routes: [{name: 'login'}]});
      } else {
        console.error('Failed to load profile data:', err);
      }
    }
  };

  const handleLogoutConfirm = async () => {
    setShowLogoutModal(false);
    await clearSession();
    navigation.reset({index: 0, routes: [{name: 'login'}]});
  };

  const handleEditProfileClose = async (updated = false) => {
    setShowEditProfileModal(false);
    if (updated) await getProfileData(true);
  };

  const handleProfileMenuPress = menu => {
    if (!loading) {
      if (menu.path === 'edit-profile') {
        setShowEditProfileModal(true);
      } else {
        navigation.navigate(menu.path, {user: profileData});
      }
    }
  };

  const handleDeleteProfilePic = async () => {
    try {
      setLoading(true);
      const response = await APIKit.post('/delete-profile-pic');
      if (response?.status) {
        setProfileData(prev => ({...prev, profileImage: ''}));
        dispatch(profileImageSlice.actions.setProfileImage(''));
      } else {
        throw new Error('Network error or token expired');
      }
    } catch (err) {
      if (err?.response?.status === 401) {
        await clearSession();
        navigation.reset({index: 0, routes: [{name: 'login'}]});
      } else {
        console.error('Failed to delete profile picture:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <RootLayout>
      <CommonHeader title="Profile" />
      <LogoutModal
        visible={showLogoutModal}
        onLogout={handleLogoutConfirm}
        onClose={() => setShowLogoutModal(false)}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            {loading ? (
              <ActivityIndicator size="small" color={primaryColor} />
            ) : (
              <>
                <Image
                  style={styles.avatar}
                  source={
                    profileData?.profileImage
                      ? {uri: profileData.profileImage}
                      : require('../../assets/image/young_avatar.jpg')
                  }
                />
                {/* Delete Icon */}
                {/* {profileData?.profileImage && (
                  <TouchableOpacity
                    style={styles.deleteIconContainer}
                    onPress={handleDeleteProfilePic}
                    activeOpacity={0.7}>
                    <DeleteIcon width={20} height={20} color="#fff" />
                  </TouchableOpacity>
                )} */}
              </>
            )}
          </View>

          <Text style={styles.fullName}>{profileData?.fullname || '-'}</Text>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <TouchableOpacity onPress={() => setShowEditProfileModal(true)}>
              <Text style={styles.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>

          {renderInfoItem('Username', profileData?.username || '-')}
          {renderInfoItem('Email', profileData?.email || '-')}
          {renderInfoItem('Phone', profileData?.phone || '-')}

          <Text
            style={[
              styles.sectionTitle,
              {
                marginTop: 10,
                marginBottom: 10,
                left: 10,
              },
            ]}>
            Profile Menu
          </Text>

          {[
            ...profilemenuList,
            {name: 'Log-Out', path: 'logout', isLogout: true},
          ].map((menu, index) => (
            <TouchableOpacity
              key={index}
              style={styles.profileTab}
              onPress={() =>
                menu.isLogout
                  ? !loading && setShowLogoutModal(true)
                  : handleProfileMenuPress(menu)
              }
              disabled={menu.isLogout && loading}>
              <View style={styles.row}>
                <Text
                  style={[styles.menuText, menu.isLogout && styles.logoutText]}>
                  {menu.name}
                </Text>
              </View>
              <View style={styles.iconCircle}>
                <Text
                  style={{
                    color: menu.isLogout
                      ? 'rgba(255, 59, 48, 0.9)'
                      : primaryColor,
                    fontSize: 18,
                  }}>
                  {'>'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <EditProfileModal
          visible={showEditProfileModal}
          onClose={handleEditProfileClose}
          userData={profileData}
        />
      </ScrollView>
    </RootLayout>
  );
}

const renderInfoItem = (label, value) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value || '-'}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    // backgroundColor: '#00000070',
    // padding: 20,
    justifyContent: 'center',
  },
  profileCard: {
    borderRadius: 20,
    // backgroundColor: '#111',
    padding: 20,
  },
  avatarContainer: {
    alignSelf: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: primaryColor,
    justifyContent: 'center',
    alignItems: 'center',
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  deleteIconContainer: {
    position: 'absolute',
    top: 105,
    right: 25,
    zIndex: 10,
    backgroundColor: 'red',
    borderRadius: 16,
    padding: 4,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.2,
    // shadowRadius: 3,
    // elevation: 4
  },
  deleteIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#333',
  },
  fullName: {
    fontSize: 22,
    fontWeight: '5400',
    color: textColor,
    textAlign: 'center',
    letterSpacing: 0.8,
  },
  activeSince: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '8%',
    marginBottom: 10,
    // padding: 20
    // profileTab: {
    padding: 14,
    // paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginHorizontal: 40,
    borderRadius: 30,
    borderLeftWidth: 2,
    borderLeftColor: '#4dabf760',
    backgroundColor: '#4dabf715',
    elevation: 2,
    // },
  },
  sectionTitle: {
    fontSize: 16,
    color: textColor,
    fontWeight: '400',
  },
  editLink: {
    color: primaryColor,
    fontSize: 14,
    right: 5,
  },
  infoRow: {
    // borderBottomWidth: 0.5,
    borderBottomColor: '#333',
    backgroundColor: '#0E0E1B30',
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  infoLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    color: textColor,
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  menuItem: {
    paddingVertical: 15,
    borderTopWidth: 0.5,
    borderTopColor: '#333',
  },
  menuText: {
    color: textColor,
    fontSize: 14,
  },
  utilityItem: {
    paddingVertical: 15,
    borderTopWidth: 0.5,
    borderTopColor: '#333',
  },
  utilityText: {
    color: textColor,
    fontSize: 14,
  },
  logoutText: {
    color: 'rgba(255, 59, 48, 0.9)',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '400',
  },
  profileTab: {
    padding: 13,
    // paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems:'center',
    justifyContent: 'space-between',
    borderRadius: 30,
    marginTop: 10,
    borderLeftWidth: 2,
    borderLeftColor: '#4dabf760',
    backgroundColor: '#4dabf715',
    elevation: 2,
  },
  menuText: {
    color: textColor,
    fontSize: 16,
    left: 15,
    fontWeight: '400',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(77, 171, 247, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
