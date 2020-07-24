import React from 'react';
import page, {font} from '../styles/StyleSheet';
import {Text, View} from 'react-native';
import {TouchableHighlight} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';

const SearchHistoryCard = ({title}) => {
  const navigation = useNavigation();
  return (
    <>
      <TouchableHighlight
        onPress={() => {
          navigation.navigate('RESULT', {
            data: {
              title: title,
            },
          });
        }}>
        <View style={page.padding}>
          <View style={page.history_card}>
            <Text style={font.body}>{title} </Text>
          </View>
        </View>
      </TouchableHighlight>
    </>
  );
};

export default SearchHistoryCard;
