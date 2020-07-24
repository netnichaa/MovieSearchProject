import React from 'react';
import TopNavigation from './src/navigation/TopNavigation';
import {Provider as FavouriteProvider} from './src/blog/FavouriteBlog';
import {Provider as SearchHistoryProvider} from './src/blog/SearchHistoryBlog';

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
