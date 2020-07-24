import React, {useLayoutEffect} from 'react';
import {SafeAreaView, Button} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import SearchBar from '../components/search_bar';
import SearchHistoryList from '../components/search_history_list';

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
