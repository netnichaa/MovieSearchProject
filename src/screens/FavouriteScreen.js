import React, {useContext, useLayoutEffect} from 'react';
import page, {font} from '../styles/StyleSheet'
import {SafeAreaView, View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import { FavouriteContext } from '../blog/favourite_blog';
import FavouriteCardList from '../components/favourite_card_list';

const FavouriteScreen = () => {
  const navigation = useNavigation();
  const {state} = useContext(FavouriteContext)

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: `Favourite`
    });
  }, [navigation]);

  return (
    <SafeAreaView>
      {state == '' ? (
        <View style={page.center_column}>
          <Text style={font.error}>NO FAVOURITE MOVIE</Text>
        </View>
      ) : (
        <FavouriteCardList result={state} />
      )}
    </SafeAreaView>
  );
};

export default FavouriteScreen;
