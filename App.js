import React from 'react';
import TopNavigation from './src/navigation/top_navigation';
import {Provider as FavouriteProvider} from './src/blog/favourite_blog';
import {Provider as SearchHistoryProvider} from './src/blog/search_history_blog';

const App = () => {
  return (
    <SearchHistoryProvider>
      <FavouriteProvider>
        <TopNavigation />
      </FavouriteProvider>
    </SearchHistoryProvider>
  );
};

export default App;
