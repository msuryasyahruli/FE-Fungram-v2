import { combineReducers } from "redux";
import userReducer from "./userReducer";
import postReducer from "./postReducer";
import commentReducer from "./commentReducer";
import storyReducer from "./storyReducer";

const rootReducer = combineReducers({
  user: userReducer,
  post: postReducer,
  comment: commentReducer,
  story: storyReducer,
});

export default rootReducer;
