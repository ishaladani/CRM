import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  contacts: [],
  contact: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

export const getContacts = createAsyncThunk(
  'contacts/getAll',
  async (params = {}, thunkAPI) => {
    try {
      // Mock API call - replace with actual service
      const mockContacts = [
        {
          id: 1,
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phoneNumber: '+1 555-0123',
          company: 'Tech Corp',
          title: 'CEO',
          status: 'ACTIVE',
        },
      ];
      return mockContacts;
    } catch (error) {
      const message = error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getContacts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getContacts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.contacts = action.payload;
      })
      .addCase(getContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = contactsSlice.actions;
export default contactsSlice.reducer;
