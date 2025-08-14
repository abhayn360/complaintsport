import * as Slices from './Slices';

const {combineReducers, configureStore} = require('@reduxjs/toolkit');

const reducers = combineReducers({
  profileImage: Slices.profileImageSlice.reducer,
});

const store = configureStore({
  reducer: reducers,
});

export default store;