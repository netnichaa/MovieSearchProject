import React from 'react';
import page, {font} from '../styles/StyleSheet';
import {Text, View, Image} from 'react-native';
import {TouchableHighlight} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';

const CardView = ({uri, title, date, description, vote}) => {
  const navigation = useNavigation();
  return (
    <>
      <TouchableHighlight
        onPress={() => {
          navigation.navigate('DETAILS', {
            data: {
              uri: uri,
              title: title,
              description: description,
              vote: vote,
              date: date,
            },
          });
        }}>
        <View style={page.padding}>
          <View style={page.card}>
            <Image
              style={page.image}
              source={{
                uri: uri,
              }}
            />
            <View style={page.data}>
              <Text style={font.bold}>{title} </Text>
              <Text style={font.footnote}>{date} </Text>
              <Text numberOfLines={4} ellipsizeMode="tail" style={font.body}>{description} </Text>
              <View style={page.stretch_row}>
              </View>
            </View>
          </View>
        </View>
      </TouchableHighlight>
    </>
  );
};

export default CardView;
