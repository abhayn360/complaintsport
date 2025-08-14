import React from 'react';
import {StyleSheet, View, Modal, ActivityIndicator} from 'react-native';

const Loading = (props) => {
  // const loading = props.loading;

  return (
    <Modal
      transparent={true}
      animationType={'fade'}
      visible={props.loading ? props.loading : false}
      onRequestClose={() => {
        ('close modal');
      }}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator color={'#3b82f690'} size="large" />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: '#3b82f610',
  },
  activityIndicatorWrapper: {
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    borderRadius: 50,
    borderWidth: .5,
    padding: 5,
    borderColor:'#fff',
    borderColor: '#3b82f690',

  },
});

export default Loading;
