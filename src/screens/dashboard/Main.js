import React, {useEffect, useState} from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, useColorScheme, Modal, TextInput, TouchableOpacity, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import RootLayout from '../../layout/RootLayout';
import { getKey } from '../../global/mmkvStorage/Storage';
import { setKey } from '../../global/mmkvStorage/Storage';
import NavigationService from '../../global/NavigationService';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';


const Main = () => {
  const [products, setProducts] = useState([]);
  const [complaints, setComplaints] = useState({}); // { [productId]: [ { text, status } ] }
  const [modalVisible, setModalVisible] = useState(false);
  const [complaintText, setComplaintText] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [menuVisible, setMenuVisible] = useState({}); // { [productId]: boolean }
const navigation=useNavigation()
  useEffect(() => {
    // Set a new dummy products array for demo
    const dummyProducts = [
      {
        id: 1,
        name: 'Digital Blood Pressure Monitor',
        description: 'Automatic, easy-to-use device for accurate blood pressure readings.',
        price: 49.99,
      },
      {
        id: 2,
        name: 'Infrared Thermometer',
        description: 'Contactless thermometer for quick and hygienic temperature checks.',
        price: 24.99,
      },
      {
        id: 3,
        name: 'Pulse Oximeter',
        description: 'Measures blood oxygen saturation and pulse rate.',
        price: 19.99,
      },
      {
        id: 4,
        name: 'Glucometer Kit',
        description: 'Complete kit for blood glucose monitoring at home.',
        price: 34.99,
      },
      {
        id: 5,
        name: 'Nebulizer Machine',
        description: 'Portable nebulizer for effective respiratory therapy.',
        price: 59.99,
      },
    ];
    try {
      setKey('purchased_products', JSON.stringify(dummyProducts));
    } catch (e) {}
    setProducts(dummyProducts);
    // Load complaints from MMKV
    const complaintsStr = getKey('product_complaints');
    if (complaintsStr) {
      try {
        setComplaints(JSON.parse(complaintsStr));
      } catch (e) {
        setComplaints({});
      }
    } else {
      setComplaints({});
    }
  }, []);

  const openComplaintModal = (product) => {
    setSelectedProduct(product);
    setComplaintText('');
    setModalVisible(true);
  };

  const submitComplaint = () => {
    if (!complaintText.trim() || !selectedProduct) return;
    const productId = selectedProduct.id;
    const newComplaint = { text: complaintText.trim(), status: 'Pending', date: new Date().toISOString() };
    const updatedComplaints = { ...complaints };
    if (!updatedComplaints[productId]) updatedComplaints[productId] = [];
    updatedComplaints[productId].push(newComplaint);
    setComplaints(updatedComplaints);
    setKey('product_complaints', JSON.stringify(updatedComplaints));
    setModalVisible(false);
  };

  // Helper to format date
  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString();
  };

  // Mark complaint as resolved
  const markResolved = (productId, idx) => {
    const updated = { ...complaints };
    if (updated[productId] && updated[productId][idx]) {
      updated[productId][idx].status = 'Resolved';
      setComplaints(updated);
      setKey('product_complaints', JSON.stringify(updated));
    }
  };

  const handleLogout = () => {
    // Clear any session keys if needed
    // For demo, just navigate to login
    navigation.navigate('login');
  };

  const renderProduct = ({item}) => (
    <LinearGradient
      colors={['#232946', '#16161a']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={[styles.productItem, styles.productItemDark]}
    >
      <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
        <Text style={[styles.productTitle, styles.productTitleDark]}>{item.name}</Text>
        <TouchableOpacity
          style={styles.dotsBtn}
          onPress={() => setMenuVisible(v => ({...v, [item.id]: !v[item.id]}))}
        >
          <Text style={styles.dotsText}>⋮</Text>
        </TouchableOpacity>
      </View>
      {/* 3-dots menu */}
      {menuVisible[item.id] && (
        <View style={styles.menuBox}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              setMenuVisible(v => ({...v, [item.id]: false}));
              openComplaintModal(item);
            }}
          >
            <Text style={styles.menuItemText}>Register Complaint</Text>
          </TouchableOpacity>
        </View>
      )}
      <Text style={[styles.productDesc, styles.productDescDark]}>{item.description}</Text>
      <Text style={[styles.productPrice, styles.productPriceDark]}>Price: ${item.price}</Text>
      {/* List complaints for this product */}
      {complaints[item.id] && complaints[item.id].length > 0 && (
        <View style={styles.complaintsSectionDark}>
          <Text style={[styles.complaintsHeader, styles.complaintsHeaderDark]}>Complaints:</Text>
          {complaints[item.id].map((c, idx) => (
            <View key={idx} style={styles.complaintItem}>
              <Text style={[styles.complaintText, styles.complaintTextDark]}>{c.text}</Text>
              <Text style={styles.complaintDate}>{formatDate(c.date)}</Text>
              <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 2}}>
                <Text style={[styles.complaintStatus, c.status === 'Pending' ? styles.statusPending : styles.statusResolved]}>{c.status}</Text>
                {c.status === 'Pending' && (
                  <TouchableOpacity
                    style={styles.resolveBtn}
                    onPress={() => markResolved(item.id, idx)}
                  >
                    <Text style={styles.resolveBtnText}>Mark as Resolved</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      )}
    </LinearGradient>
  );
// Add styles for the 3-dots menu
// Place these inside your StyleSheet.create block if not already present
// dotsBtn, dotsText, menuBox, menuItem, menuItemText

  return (
    <RootLayout style={{flex: 1, backgroundColor: '#0A0F1C'}}>
      <SafeAreaView style={{flex: 1, padding: 20}}>
         <TouchableOpacity style={styles.logoutIconBtn} onPress={handleLogout}>
            <Icon name="logout" size={26} color="#a78bfa" />
          </TouchableOpacity>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
          <Text style={[styles.header, styles.headerDark]}>Purchased Products</Text>
         
        </View>
        {products.length === 0 ? (
          <Text style={[styles.emptyText, styles.emptyTextDark]}>No products purchased yet.</Text>
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item, idx) => item.id ? String(item.id) : String(idx)}
            renderItem={renderProduct}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 40}}
          />
        )}
        {/* Complaint Modal */}
        <Modal
          visible={modalVisible}
          animationType="slide"
          transparent
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <LinearGradient
              colors={["#232946", "#16161a"]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={[styles.modalContent, styles.modalContentDark]}
            >
              <Text style={[styles.modalTitle, styles.modalTitleDark]}>Register Complaint</Text>
              <TextInput
                style={[styles.input, styles.inputDark]}
                placeholder="Describe your complaint..."
                placeholderTextColor="#aaa"
                value={complaintText}
                onChangeText={setComplaintText}
                multiline
              />
              <View style={{flexDirection: 'row', justifyContent: 'flex-end', marginTop: 18}}>
                <Pressable onPress={() => setModalVisible(false)} style={[styles.modalBtn, styles.cancelBtn]}>
                  <Text style={styles.modalBtnText}>Cancel</Text>
                </Pressable>
                <Pressable onPress={submitComplaint} style={[styles.modalBtn, styles.submitBtn]}>
                  <Text style={styles.modalBtnText}>Submit</Text>
                </Pressable>
              </View>
            </LinearGradient>
          </View>
        </Modal>
      </SafeAreaView>
    </RootLayout>
  );
};

const styles = StyleSheet.create({
  complaintBtn: {
    marginTop: 12,
    backgroundColor: '#4C3FC9',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  complaintBtnDark: {
    backgroundColor: '#232946',
    borderWidth: 1,
    borderColor: '#a78bfa',
  },
  complaintBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  complaintBtnTextDark: {
    color: '#a78bfa',
  },
  complaintsSectionDark: {
    marginTop: 16,
    backgroundColor: '#232946',
    borderRadius: 8,
    padding: 10,
  },
  complaintsHeader: {
    fontWeight: 'bold',
    color: '#4C3FC9',
    marginBottom: 6,
  },
  complaintsHeaderDark: {
    color: '#a78bfa',
  },
  complaintItem: {
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  complaintText: {
    color: '#333',
    fontSize: 14,
  },
  complaintTextDark: {
    color: '#fff',
  },
  complaintStatus: {
    fontSize: 13,
    fontWeight: 'bold',
    marginRight: 10,
  },
  complaintDate: {
    color: '#b3b3cc',
    fontSize: 12,
    marginTop: 2,
  },
  resolveBtn: {
    marginLeft: 8,
    backgroundColor: '#232946',
    borderWidth: 1,
    borderColor: '#a78bfa',
    borderRadius: 6,
    paddingVertical: 2,
    paddingHorizontal: 10,
  },
  resolveBtnText: {
    color: '#a78bfa',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusPending: {
    color: '#f59e42',
  },
  statusResolved: {
    color: '#22c55e',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 24,
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  modalContentDark: {
    backgroundColor: '#232946',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4C3FC9',
    marginBottom: 16,
  },
  modalTitleDark: {
    color: '#a78bfa',
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    color: '#333',
    minHeight: 60,
    fontSize: 15,
  },
  inputDark: {
    backgroundColor: '#16161a',
    color: '#fff',
  },
  modalBtn: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginLeft: 10,
  },
  cancelBtn: {
    backgroundColor: '#aaa',
  },
  submitBtn: {
    backgroundColor: '#4C3FC9',
  },
  modalBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4C3FC9',
    textAlign: 'center',
  },
  headerDark: {
    color: '#a78bfa',
  },
  emptyText: {
    color: '#aaa',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  emptyTextDark: {
    color: '#6666a3',
  },
  productItem: {
    borderRadius: 14,
    padding: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },
  productItemDark: {
    borderWidth: 1,
    borderColor: '#232946',
  },
  productTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#e5e5e590',
    marginBottom: 6,
  },
  productTitleDark: {
    color: '#fff',
  },
  productDesc: {
    fontSize: 15,
    color: '#666',
    marginBottom: 8,
  },
  productDescDark: {
    color: '#b3b3cc',
  },
  productPrice: {
    fontSize: 15,
    color: '#4C3FC9',
    fontWeight: '600',
  },
  productPriceDark: {
    color: '#a78bfa',
  },
  dotsBtn: {
    padding: 6,
  },
  dotsText: {
    color: '#a78bfa',
    fontSize: 18,
  },
  menuBox: {
    position: 'absolute',
    top: 40,
    right: 10,
    backgroundColor: '#16161a',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  menuItemText: {
    color: '#a78bfa',
    fontSize: 14,
  },
  logoutIconBtn: {
    backgroundColor: 'transparent',
    padding: 6,
    borderRadius: 20,
    alignSelf: 'flex-end',
  },
});

export default Main;
