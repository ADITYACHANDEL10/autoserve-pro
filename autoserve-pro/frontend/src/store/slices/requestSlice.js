import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchRequests = createAsyncThunk('requests/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/requests');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch requests');
  }
});

export const createRequest = createAsyncThunk('requests/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/requests', payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create request');
  }
});

export const updateRequest = createAsyncThunk('requests/update', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/requests/${id}`, payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update request');
  }
});

export const updateRequestStatus = createAsyncThunk('requests/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/requests/${id}/status`, { status });
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update status');
  }
});

export const deleteRequest = createAsyncThunk('requests/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/requests/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete request');
  }
});

const requestSlice = createSlice({
  name: 'requests',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    // Socket.IO live updates
    socketRequestNew: (state, action) => {
      state.items.unshift(action.payload);
    },
    socketRequestUpdated: (state, action) => {
      const idx = state.items.findIndex((r) => r._id === action.payload._id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    socketRequestDeleted: (state, action) => {
      state.items = state.items.filter((r) => r._id !== action.payload.id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRequests.pending, (state) => { state.loading = true; })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createRequest.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateRequest.fulfilled, (state, action) => {
        const idx = state.items.findIndex((r) => r._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((r) => r._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteRequest.fulfilled, (state, action) => {
        state.items = state.items.filter((r) => r._id !== action.payload);
      });
  },
});

export const { socketRequestNew, socketRequestUpdated, socketRequestDeleted } = requestSlice.actions;
export default requestSlice.reducer;
