import React, {createContext, useReducer} from 'react';

export default (reducer, actions, initialState) => {
  const FavouriteContext = createContext();

  const Provider = ({children}) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    const boundActions = {};
    for (var key in actions) {
      boundActions[key] = actions[key](dispatch);
    }

    return (
      <FavouriteContext.Provider value={{state: state, ...boundActions}}>
        {children}
      </FavouriteContext.Provider>
    );
  };

  return {FavouriteContext, Provider};
};
