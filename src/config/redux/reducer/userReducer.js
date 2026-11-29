import { USER_TYPES } from "../actionTypes";

const initialState = {
  user: { data: {}, isLoading: false, isError: false },
  viewerUser: { data: {}, isLoading: false, isError: false },
  listUser: { data: [], isLoading: false, isError: false, pagination: {} },
};

const userReducer = (state = initialState, action) => {
  const { meta, type, payload } = action;
  switch (type) {
    case USER_TYPES.GET_USER:
      return {
        ...state,
        user: { data: payload || {}, isLoading: false, isError: false },
      };

    case USER_TYPES.GET_USER_LOADING:
      return {
        ...state,
        user: { ...state.user, isLoading: true, isError: false },
      };

    case USER_TYPES.GET_USER_FAILED:
      return {
        ...state,
        user: { ...state.user, isLoading: false, isError: payload },
      };

    case USER_TYPES.GET_VIEWER_USER:
      return {
        ...state,
        viewerUser: { data: payload || {}, isLoading: false, isError: false },
      };

    case USER_TYPES.GET_VIEWER_USER_LOADING:
      return {
        ...state,
        viewerUser: { data: {}, isLoading: true, isError: false },
      };

    case USER_TYPES.GET_VIEWER_USER_FAILED:
      return {
        ...state,
        viewerUser: { ...state.viewerUser, isLoading: false, isError: payload },
      };

    case USER_TYPES.GET_ALL_USERS:
      return {
        ...state,
        listUser: {
          data: Array.isArray(payload) ? payload : [],
          isLoading: false,
          isError: false,
          pagination: meta || {},
        },
      };

    case USER_TYPES.GET_ALL_USERS_LOADING:
      return {
        ...state,
        listUser: { ...state.listUser, isLoading: true, isError: false },
      };

    case USER_TYPES.GET_ALL_USERS_FAILED:
      return {
        ...state,
        listUser: { ...state.listUser, isLoading: false, isError: payload },
      };

    default:
      return state;
  }
};

export default userReducer;
