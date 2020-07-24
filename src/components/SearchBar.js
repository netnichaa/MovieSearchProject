import React, {useContext, useState} from 'react';
import {Button, View, TextInput} from 'react-native';
import {SearchHistoryContext} from '../blog/search_history_blog';
import page, {input} from '../styles/StyleSheet';
import {useNavigation} from '@react-navigation/native';

const SearchBar = () => {
  const navigation = useNavigation();
  const {addData} = useContext(SearchHistoryContext);
  const [value, onChangeText] = useState('');

  addValue = (value) => {
    if (value == '') return;
    addData(value);
    navigation.navigate('RESULT', {
      data: {
        title: value,
      }
    });
  };

  return (
    <View style={page.row}>
      <TextInput
        style={input.default}
        onChangeText={(text) => {
          onChangeText(text);
        }}
        value={value}
      />
      <Button
        title="search"
        color='black'
        onPress={() => {
          addValue(value);
        }}
      />
    </View>
  );
};

export default SearchBar;
