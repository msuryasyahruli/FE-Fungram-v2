import { COMMENT_TYPES } from "../actionTypes";

const initialState = {
  comments: { data: [], isLoading: false, isError: false },
};

const commentReducer = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case COMMENT_TYPES.GET_COMMENTS:
      return {
        ...state,
        comments: {
          data: Array.isArray(payload) ? payload : [],
          isLoading: false,
          isError: false,
        },
      };

    case COMMENT_TYPES.GET_COMMENTS_LOADING:
      return {
        ...state,
        comments: { ...state.comments, isLoading: true, isError: false },
      };

    case COMMENT_TYPES.GET_COMMENTS_FAILED:
      return {
        ...state,
        comments: { ...state.comments, isLoading: false, isError: payload },
      };

    default:
      return state;
  }
};

export default commentReducer;
