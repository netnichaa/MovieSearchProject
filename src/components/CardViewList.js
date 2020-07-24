import React from 'react';
import {FlatList} from 'react-native';
import CardView from './CardView';

const CardViewList = ({result}) => {

  return (
    <>
      <FlatList
        data={result}
        keyExtractor={(item) => item.overview}
        renderItem={({item}) => {
          return (
            <CardView
              uri={`https://image.tmdb.org/t/p/w92/${item.poster_path}`}
              date={item.release_date}
              vote={item.vote_average}
              title={item.original_title}
              description={item.overview}
            />
          );
        }}
      />
    </>
  );
};

export default CardViewList;
