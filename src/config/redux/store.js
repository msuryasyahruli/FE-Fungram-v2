import { applyMiddleware, createStore } from "@reduxjs/toolkit";
import rootReducer from "./reducer/rootReducer";
import { thunk } from "redux-thunk";
import logger from "redux-logger";

const middleware = import.meta.env.DEV ? [thunk, logger] : [thunk];

export const store = createStore(rootReducer, applyMiddleware(...middleware));

export default store;
