const {createSlice} = require('@reduxjs/toolkit');

export const profileImageSlice = createSlice({
  name: 'profileImage',
  initialState: {
    image: null,
  },
  reducers: {
    setProfileImage: (state, action) => {
      state.image = action.payload;
    },
  },
});

