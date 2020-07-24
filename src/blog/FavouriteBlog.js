import createDataContext from './FavouriteProvider';

const blogReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      const newState = [
        {
          title: action.payload.title,
          uri: action.payload.uri,
          description: action.payload.description,
          vote: action.payload.vote,
          date: action.payload.date,
        },
        ...state,
      ];
      return newState;
    case 'DELETE':
      return state.filter(
        (item) => item.description !== action.payload.description,
      );
    default:
      return state;
  }
};

const addData = (dispatch) => {
  return (data) => {
    dispatch({
      type: 'ADD',
      payload: {
        title: data.title,
        uri: data.uri,
        description: data.description,
        vote: data.vote,
        date: data.date,
      },
    });
  };
};

const deleteData = (dispatch) => {
  return (data) => {
    dispatch({
      type: 'DELETE',
      payload: {
        title: data.title,
        uri: data.uri,
        description: data.description,
        vote: data.vote,
        date: data.date,
      },
    });
  };
};

export const {FavouriteContext, Provider} = createDataContext(
  blogReducer,
  {addData, deleteData},
  [],
);
