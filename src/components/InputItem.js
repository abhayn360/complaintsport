import {useTheme} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {View, TextInput, Text, StyleSheet, useColorScheme, Platform} from 'react-native';

//props style,titleStyle,required,placeholder,inputStyle,inputContainerStyle,errorStyle,errorMessage,currency
// onchange,secureTextEntry,multiline,disabledStyle,keyboardType,editable
const InputItem = props => {
  const [currency, setcurrency] = useState();
  const [value, setValue] = useState();
  
  const formatPlaceholder = (placeholder) => {
    if (placeholder && placeholder.length > 18) {
      return placeholder.substring(0, 18) + '...';
    }
    return placeholder;
  };
  
  return (
    <View style={{...styles.root, ...props.style}}>
      {props.title && (
        <Text
          style={{
            ...styles.titleStyle,
            ...props.titleStyle,
          }}>
          {props.title}
          {props.required && <Text style={{color: '#ef4444'}}>*</Text>}
        </Text>
      )}
      <View
        style={{...styles.inputContainerStyle, ...props.inputContainerStyle}}>
        <TextInput
          multiline={props.multiline}
          secureTextEntry={props.secureTextEntry}
          placeholder={formatPlaceholder(props?.placeholder)}
          placeholderTextColor={props.placeholderTextColor ?? '#94a3b8'}
          editable={props.editable}
          keyboardType={props.keyboardType}
          onBlur={props?.onBlur}
          onFocus={props?.onFocus}
          value={props?.value}
          style={[
            styles.inputStyle,
            {
              height: Platform.OS === 'ios' ? 48 : 50,
              backgroundColor: 'rgba(30, 41, 59, 0.7)',
              color: '#fff',
              borderWidth: 1,
              borderColor: 'rgba(59, 130, 246, 0.2)',
              borderRadius: 12,
            },
            props.inputStyle,
            props?.editable == false && styles.disabledStyle,
            props?.currency && {marginBottom: 0},
          ]}
          onChangeText={text => props.onchange && props.onchange(text)}
        />
      </View>
      {!!props.errorMessage && props.errorMessage.length > 0 && (
        <Text style={{...styles.errorStyle, ...props.errorStyle}}>
          {props.errorMessage}
        </Text>
      )}
    </View>
  );
};

export default InputItem;

const styles = StyleSheet.create({
  root: {
    flexDirection: 'column',
  },
  titleStyle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#94a3b8',
    marginBottom: 2,
  },
  inputContainerStyle: {
    flexDirection: 'row',
  },
  inputStyle: {
    margin: 0,
    flex: 1,
    fontSize: 14,
    color: '#fff',
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  currency: {
    backgroundColor: '#c3d4e6',
    textAlign: 'center',
    textAlignVertical: 'center',
    flex: 0.2,
    paddingVertical: 8
  },
  errorStyle: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 2,
  },
  disabledStyle: {
    opacity: 0.7,
  },
});
