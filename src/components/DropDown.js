/* eslint-disable prettier/prettier */
import {Picker} from '@react-native-picker/picker';
import {useTheme} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View, Platform, useColorScheme} from 'react-native';
import {BottomSheet, Button} from 'react-native-elements';

//props : style,titleStyle,placeholder,enabled,data,selectedValue,onValueChange
//title,errorMessage,inputContainerStyle
export default function Dropdown(props) {
  const [isShowbottomSheet, showbottomSheet] = useState(false);
  const [selectedlabel, setselectedlabel] = useState('');
  const {colors} = useTheme();
  const scheme = useColorScheme();

  useEffect(() => {
    setselectedlabel(getLabelFromValue(props.selectedValue));
  }, [props.selectedValue]);

  const getLabelFromValue = value => {
    if (props.data) {
      const list = props.data.filter(item => item.value === value);
      if (list.length > 0) {
        return list[0].title;
      }
      return props.placeholder ? props.placeholder : '';
    }
  };

  return (
    <View style={{...styles.root, ...props.style}}>
      {props.title && (
        <Text
          style={{
            ...styles.titleStyle,
            ...props.titleStyle,
            color: '#94a3b8',
            fontSize: 14,
            fontWeight: '500',
            marginBottom: 2,
          }}>
          {props.title}
          {props.required && <Text style={{color: '#ef4444'}}>*</Text>}
        </Text>
      )}
      {Platform.OS === 'android' ? (
        <View
          style={{
            ...styles.inputContainerStyle,
            ...props.inputContainerStyle,
            backgroundColor: 'rgba(30, 41, 59, 0.7)',
            borderWidth: 1,
            borderColor: 'rgba(59, 130, 246, 0.2)',
            borderRadius: 12,
            height: Platform.OS === 'ios' ? 48 : 50,
            marginTop: 6,
            overflow: 'hidden',
          }}>
          <Picker
            enabled={props.enabled === true || props.enabled === 'true'}
            mode="dropdown"
            selectedValue={props.selectedValue}
            style={{backgroundColor: 'transparent'}}
            dropdownIconColor="#94a3b8"
            onValueChange={(itemValue, itemIndex) =>
              props?.onValueChange(itemValue, itemIndex)
            }>
            {props?.placeholder && (
              <Picker.Item
                label={props.placeholder}
                value={null}
                style={{color: '#fff', fontSize: 14, backgroundColor: 'rgba(30, 41, 59, 0.7)'}}
                color={'#fff'}
              />
            )}

            {props?.data &&
              props?.data.map((item, key) => (
                <Picker.Item
                  label={item.title + ''}
                  value={item.value}
                  key={key}
                  style={{fontSize: 14, backgroundColor: 'rgba(30, 41, 59, 0.7)'}}
                  color={'#fff'}
                />
              ))}
          </Picker>
        </View>
      ) : (
        <View
          style={{...styles.inputContainerStyle, ...props.inputContainerStyle}}>
          <TouchableOpacity
            onPress={() => {
              showbottomSheet(true);
            }}
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: 'rgba(30, 41, 59, 0.7)',
              borderWidth: 1,
              borderColor: 'rgba(59, 130, 246, 0.2)',
              borderRadius: 12,
              height: Platform.OS === 'ios' ? 48 : 50,
              marginTop: 6,
            }}
            // disabled={!props.enabled}
          >
            <Text
              style={{
                paddingHorizontal: 15, 
                paddingVertical: 12, 
                color: selectedlabel === props.placeholder ? '#94a3b8' : '#fff',
                fontSize: 14,
              }}>
              {selectedlabel}
            </Text>
          </TouchableOpacity>
          <BottomSheet
            containerStyle={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}}
            isVisible={isShowbottomSheet}>
            <View style={{backgroundColor: '#fff', borderTopLeftRadius: 12, borderTopRightRadius: 12, overflow: 'hidden'}}>
              <Picker
                style={{backgroundColor: 'white'}}
                mode="dropdown"
                selectedValue={props.selectedValue}
                onValueChange={(itemValue, itemIndex) => {
                  props.onValueChange &&
                    props.onValueChange(itemValue, itemIndex);
                  showbottomSheet(false);
                }}>
                {props.placeholder && (
                  <Picker.Item
                    label={props.placeholder}
                    style={{color: '#000'}}
                    color="#000"
                    value={null}
                  />
                )}
                {props.data &&
                  props.data.map((item, key) => (
                    <Picker.Item 
                      label={item.title} 
                      value={item.value} 
                      key={key}
                      color="#000" 
                    />
                  ))}
              </Picker>

              <TouchableOpacity
                style={{
                  backgroundColor: '#3b82f6',
                  paddingVertical: 12,
                  alignItems: 'center',
                }}
                onPress={() => showbottomSheet(false)}>
                <Text style={{color: '#fff', fontWeight: '600', fontSize: 16}}>Close</Text>
              </TouchableOpacity>
            </View>
          </BottomSheet>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'column',
    flex: 1,
  },
  titleStyle: {
    fontSize: 14,
  },
  inputContainerStyle: {
    flex: 1,
  },
});
