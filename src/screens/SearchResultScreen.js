import React, {useState, useEffect, useLayoutEffect} from 'react';
import {SafeAreaView, View, Text} from 'react-native';
import movie from '../api/movie_api';
import CardViewList from '../components/CardViewList';
import page, {font} from '../styles/StyleSheet';
import {useNavigation} from '@react-navigation/native';

const SearchResultScreen = ({route}) => {
  const {title} = route.params.data;
  const [result, setResult] = useState([]);

  const fetchMobile = async () => {
    const response = await movie.get('/api/movies/search', {
      params: {
        query: title,
      },
    });
    setResult(response.data.results);
  };

  useEffect(() => {
    fetchMobile();
  }, []);

  const navigation = useNavigation();
  
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: `Search Result`
    });
  }, [navigation]);

  return (
    <SafeAreaView>
      {result == '' ? (
        <View style={page.center_column}>
          <Text style={font.error}>NO RESULT</Text>
        </View>
      ) : (
        <CardViewList result={result} />
      )}
    </SafeAreaView>
  );
};

export default SearchResultScreen;
