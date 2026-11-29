import { STORY_TYPES } from "../actionTypes";

const initialState = {
  stories: { data: [], isLoading: false, isError: false },
};

const storyReducer = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case STORY_TYPES.GET_STORIES:
      return {
        ...state,
        stories: {
          data: Array.isArray(payload) ? payload : [],
          isLoading: false,
          isError: false,
        },
      };

    case STORY_TYPES.GET_STORIES_LOADING:
      return {
        ...state,
        stories: { ...state.stories, isLoading: true, isError: false },
      };

    case STORY_TYPES.GET_STORIES_FAILED:
      return {
        ...state,
        stories: { ...state.stories, isLoading: false, isError: payload },
      };

    default:
      return state;
  }
};

export default storyReducer;
