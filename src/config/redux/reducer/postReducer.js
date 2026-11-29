import { POST_TYPES } from "../actionTypes";

const initialState = {
  posts: { data: [], isLoading: false, isError: false, pagination: {} },
  postDetail: { data: null, isLoading: false, isError: false },
  userPosts: { data: [], isLoading: false, isError: false, pagination: {} },
};

const postReducer = (state = initialState, action) => {
  const { meta, type, payload } = action;
  switch (type) {
    case POST_TYPES.GET_ALL_POSTS:
      return {
        ...state,
        posts: {
          data: Array.isArray(payload) ? payload : [],
          isLoading: false,
          isError: false,
          pagination: meta || {},
        },
      };

    case POST_TYPES.GET_ALL_POSTS_LOADING:
      return {
        ...state,
        posts: { ...state.posts, isLoading: true, isError: false },
      };

    case POST_TYPES.GET_ALL_POSTS_FAILED:
      return {
        ...state,
        posts: { ...state.posts, isLoading: false, isError: payload },
      };

    case POST_TYPES.GET_DETAIL_POST:
      return {
        ...state,
        postDetail: { data: payload ?? null, isLoading: false, isError: false },
      };

    case POST_TYPES.GET_DETAIL_POST_LOADING:
      return {
        ...state,
        postDetail: { ...state.postDetail, isLoading: true, isError: false },
      };

    case POST_TYPES.GET_DETAIL_POST_FAILED:
      return {
        ...state,
        postDetail: { ...state.postDetail, isLoading: false, isError: payload },
      };

    case POST_TYPES.GET_USER_POSTS:
      return {
        ...state,
        userPosts: {
          data: Array.isArray(payload) ? payload : [],
          isLoading: false,
          isError: false,
          pagination: meta || {},
        },
      };

    case POST_TYPES.GET_USER_POSTS_LOADING:
      return {
        ...state,
        userPosts: { ...state.userPosts, isLoading: true, isError: false },
      };

    case POST_TYPES.GET_USER_POSTS_FAILED:
      return {
        ...state,
        userPosts: { ...state.userPosts, isLoading: false, isError: payload },
      };

    default:
      return state;
  }
};

export default postReducer;
