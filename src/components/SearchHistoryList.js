import React, {useContext} from 'react';
import {FlatList} from 'react-native';
import {SearchHistoryContext} from '../blog/SearchHistoryBlog';
import SearchHistoryCard from './SearchHistoryCard';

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
