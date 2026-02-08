import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  deals: [],
  deal: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

export const getDeals = createAsyncThunk(
  'deals/getAll',
  async (params = {}, thunkAPI) => {
    try {
      // Mock API call - replace with actual service
      const mockDeals = [
        {
          id: 1,
          name: 'Enterprise Software Deal',
          value: 150000,
          stage: 'PROPOSAL',
          probability: 75,
          contact: 'John Doe',
          company: 'Tech Corp',
        },
      ];
      return mockDeals;
    } catch (error) {
      const message = error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const dealsSlice = createSlice({
  name: 'deals',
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
      .addCase(getDeals.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDeals.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.deals = action.payload;
      })
      .addCase(getDeals.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = dealsSlice.actions;
export default dealsSlice.reducer;
