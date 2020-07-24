import React from 'react';
import {FlatList} from 'react-native';
import CardView from './card_view';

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
