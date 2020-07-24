import React, {useLayoutEffect} from 'react';
import {SafeAreaView, Button} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import SearchBar from '../components/SearchBar';
import SearchHistoryList from '../components/SearchHistoryList';

const SearchScreen = () => {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: 'Search Movie',
      headerRight: () => (
        <Button
          title="Favourite"
          onPress={() => {
            navigation.navigate('FAVOURITE');
          }}
        />
      ),
    });
  });

  return (
    <SafeAreaView>
      <SearchBar />
      <SearchHistoryList />
    </SafeAreaView>
  );
};

export default SearchScreen;
