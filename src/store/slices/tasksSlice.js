import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  task: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

export const getTasks = createAsyncThunk(
  'tasks/getAll',
  async (params = {}, thunkAPI) => {
    try {
      // Mock API call - replace with actual service
      const mockTasks = [
        {
          id: 1,
          title: 'Follow up with John Doe',
          description: 'Discuss proposal feedback',
          type: 'CALL',
          status: 'TODO',
          priority: 'HIGH',
          dueDate: '2024-01-20',
          assignedTo: 'Jane Smith',
        },
      ];
      return mockTasks;
    } catch (error) {
      const message = error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const tasksSlice = createSlice({
  name: 'tasks',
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
      .addCase(getTasks.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = action.payload;
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = tasksSlice.actions;
export default tasksSlice.reducer;
