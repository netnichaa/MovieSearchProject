import React, {useContext, useState, useLayoutEffect, useEffect} from 'react';
import page, {font} from '../styles/StyleSheet';
import {SafeAreaView, View, Text, Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {TouchableHighlight} from 'react-native-gesture-handler';
import {FavouriteContext} from '../blog/favourite_blog';

const MovieDetailsScreen = ({route}) => {
  const {title, description, uri, vote, date} = route.params.data ?? {
    title: '',
    uri: '',
    description: '',
    vote: '',
  };
  const navigation = useNavigation();
  const {state, addData, deleteData} = useContext(FavouriteContext);
  const [isClick, onClick] = useState(false);

  addToFav = (isClick) => {
    if (isClick) {
      addData({
        uri: uri,
        title: title,
        description: description,
        vote: vote,
        date: date,
      });
    } else {
      deleteData({
        uri: uri,
        title: title,
        description: description,
        vote: vote,
        date: date,
      });
    }
  };

  useEffect(() => {
    const data = state.filter((item) => {
      return item.description === description;
    });
    onClick(data.length == 0);
  }, [state]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: title,
    });
  }, []);

  return (
    <SafeAreaView>
      <View style={page.column}>
        <View style={page.center}>
          <Image
            style={page.imageOnScreen}
            source={{
              uri: uri,
            }}
          />
        </View>
        <View style={page.padding}>
          <View style={page.stretch_row}>
            <View style={page.column}>
              <Text style={font.content_bold}>{title}</Text>
              <Text style={font.content_body}>Average votes: {vote} / 10</Text>
            </View>
            <View style={page.fav_button}>
              <TouchableHighlight
                onPress={() => {
                  addToFav(isClick);
                }}>
                <Text style={isClick ? font.unfav_button : font.fav_button}>
                  {isClick ? 'Favorite' : 'Unfavourite'}
                </Text>
              </TouchableHighlight>
            </View>
          </View>
          <Text style={font.content_body}>{description}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MovieDetailsScreen;
