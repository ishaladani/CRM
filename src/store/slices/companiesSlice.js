import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  companies: [],
  company: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

export const getCompanies = createAsyncThunk(
  'companies/getAll',
  async (params = {}, thunkAPI) => {
    try {
      // Mock API call - replace with actual service
      const mockCompanies = [
        {
          id: 1,
          name: 'Tech Corp',
          industry: 'Technology',
          website: 'https://techcorp.com',
          contactCount: 12,
        },
      ];
      return mockCompanies;
    } catch (error) {
      const message = error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const companiesSlice = createSlice({
  name: 'companies',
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
      .addCase(getCompanies.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCompanies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.companies = action.payload;
      })
      .addCase(getCompanies.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = companiesSlice.actions;
export default companiesSlice.reducer;
