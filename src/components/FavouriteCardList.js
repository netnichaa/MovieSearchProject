import React from 'react';
import {FlatList} from 'react-native';
import CardView from './CardView';

const FavouriteCardList = ({result}) => {
  return (
    <>
      <FlatList
        data={result}
        keyExtractor={(item) => item.description}
        renderItem={({item}) => {
          return (
            <CardView
              uri={item.uri}
              date={item.date}
              vote={item.vote}
              title={item.title}
              description={item.description}
            />
          );
        }}
      />
    </>
  );
};

export default FavouriteCardList;
