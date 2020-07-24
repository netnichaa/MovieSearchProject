import createDataContext from './SearchHistoryProvider';

const blogReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      return [{title: action.payload}, ...state];
    default:
      return state;
  }
};

const addData = (dispatch) => {
  return (title) => {
    dispatch({type: 'ADD', payload: title});
  };
};

export const {SearchHistoryContext, Provider} = createDataContext(
  blogReducer,
  {addData},
  [],
);
