import { combineReducers } from "redux";
import userReducer from "./userReducer";
import postReducer from "./postReducer";
import commentReducer from "./commentReducer";
import storyReducer from "./storyReducer";
import notificationReducer from "./notificationReducer";

const rootReducer = combineReducers({
  user: userReducer,
  post: postReducer,
  comment: commentReducer,
  story: storyReducer,
  notification: notificationReducer,
});

export default rootReducer;
