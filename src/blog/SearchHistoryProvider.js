import React, {createContext, useReducer} from 'react';

export default (reducer, actions, initialState) => {
  const SearchHistoryContext = createContext();

  const Provider = ({children}) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    const boundActions = {};
    for (var key in actions) {
      boundActions[key] = actions[key](dispatch);
    }

    return (
      <SearchHistoryContext.Provider value={{state: state, ...boundActions}}>
        {children}
      </SearchHistoryContext.Provider>
    );
  };

  return {SearchHistoryContext, Provider};
};
