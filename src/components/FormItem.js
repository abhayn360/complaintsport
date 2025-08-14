import React, {useEffect, useState, useRef} from 'react';
import {useTheme} from '@react-navigation/native';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  useColorScheme,
  Platform,
} from 'react-native';
import InputItem from './InputItem';
import Dropdown from './DropDown';

// props: type, title, value, options (optional), editable, enabled, onChangeData, error, inputStyle, etc.
const FormItem = props => {
  console.log('form item', props);

  const [value, setValue] = useState(props?.value || '');
  const [isfocused, setIsfocused] = useState(false);
  const {colors} = useTheme();
  const scheme = useColorScheme();
  const hasInitialized = useRef(false);

  const animVal = useRef(new Animated.Value(1)).current;
  const animTransform = animVal.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [1, 0.95, 1],
  });

  useEffect(() => {
    // Only update local state if this is the initial render or if the prop value 
    // is different from what we have locally (to avoid interfering with typing)
    if (!hasInitialized.current || (props?.value !== value && !isfocused)) {
      setValue(props?.value !== undefined && props?.value !== null ? String(props?.value) : '');
      hasInitialized.current = true;
    }
  }, [props?.value, isfocused]);

  const handleChange = newValue => {
    console.log('new value', newValue);

    setValue(newValue);
    props.onChangeData && props.onChangeData(props.code, newValue);
  };

  // const handleFocus = () => {
  //   setIsfocused(true);
  // };

  const isEditable =
    props.editable === true ||
    props.editable === 'true' ||
    props?.isEditable === true ||
    props?.isEditable === 'true';

  const isEnabled = props.enabled === true || props.enabled === 'true';
  const isReallyEditable =
    props.isEditable === true || props.isEditable === 'true';

  const renderTitle = () =>
    props?.title ? (
      <Text style={styles.title}>
        {props.title}
        {props?.required && <Text style={{color: '#ef4444'}}> *</Text>}
      </Text>
    ) : null;

  const renderInput = () => (
    <InputItem
      secureTextEntry={props?.password === 'password'}
      onchange={handleChange}
      // onFocus={handleFocus}
      editable={isEditable}
      keyboardType={props?.type === 'number' ? 'numeric' : 'default'}
      placeholder={props?.placeholder}
      value={value !== undefined && value !== null ? String(value) : ''}
      inputStyle={{
        ...styles.baseInput,
        ...props.inputStyle,
        // ...hilight,
      }}
    />
  );

  const renderDropdown = () => {
    const options = props.options;

    return (
      <Dropdown
        placeholder={props?.placeholder || 'Select'}
        inputContainerStyle={{
          ...styles.baseInput,
          ...props.inputStyle,
          // ...hilight,
          backgroundColor: 'white',
          paddingVertical: 0,
          paddingHorizontal: 0,
        }}
        data={options}
        selectedValue={value}
        enabled={isEnabled || isReallyEditable}
        onValueChange={handleChange}
      />
    );
  };

  const getElement = () => {
    switch (props?.type) {
      case 'text':
      case 'email':
      case 'number':
      case 'password':
        return (
          <Animated.View>
            {renderTitle()}
            {renderInput()}
          </Animated.View>
        );

      case 'select':
        return (
          <Animated.View style={{transform: [{scale: animTransform}]}}>
            {renderTitle()}
            {renderDropdown()}
          </Animated.View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={[styles.root, {paddingHorizontal: props?.paddingHorizontal}]}>
      {getElement()}
      {props?.error ? (
        <Text style={styles.errorMessage}>{props.error}</Text>
      ) : null}
    </View>
  );
};

export default FormItem;

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 0,
    marginTop: 5,
    paddingBottom: 5,
  },
  baseInput: {
    borderRadius: 12,
    height: Platform.OS === 'ios' ? 48 : 50,
    maxHeight: 52,
    paddingVertical: 10,
    marginTop: 6,
    marginBottom: 5,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    color: '#fff',
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
    color: '#94a3b8',
  },
  errorMessage: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 2,
  },
});
