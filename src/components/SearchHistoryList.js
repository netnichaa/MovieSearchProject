import React, {useContext} from 'react';
import {FlatList} from 'react-native';
import {SearchHistoryContext} from '../blog/search_history_blog';
import SearchHistoryCard from './search_history_card';

const SearchHistoryList = () => {
  const {state} = useContext(SearchHistoryContext);

  return (
    <>
        <FlatList
          data={state}
          keyExtractor={(item) => item.title}
          renderItem={({item}) => {
            return <SearchHistoryCard title={item.title} />;
          }}
        />
    </>
  );
};

export default SearchHistoryList;
