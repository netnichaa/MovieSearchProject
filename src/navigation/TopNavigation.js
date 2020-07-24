import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import SearchScreen from '../screens/SearchScreen';
import SearchResultScreen from '../screens/SearchResultScreen';
import MovieDetailsScreen from '../screens/MovieDetailsScreen';
import FavouriteScreen from '../screens/FavouriteScreen';

const Stack = createStackNavigator();

const TopNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SEARCH">
        <Stack.Screen name="SEARCH" component={SearchScreen} />
        <Stack.Screen name="RESULT" component={SearchResultScreen} />
        <Stack.Screen name="DETAILS" component={MovieDetailsScreen} />
        <Stack.Screen name="FAVOURITE" component={FavouriteScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default TopNavigation;
