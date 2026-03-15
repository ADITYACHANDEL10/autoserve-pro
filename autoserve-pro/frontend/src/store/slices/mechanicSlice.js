import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchMechanics = createAsyncThunk('mechanics/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/mechanics');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch mechanics');
  }
});

export const createMechanic = createAsyncThunk('mechanics/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/mechanics', payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to add mechanic');
  }
});

export const updateMechanic = createAsyncThunk('mechanics/update', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/mechanics/${id}`, payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update mechanic');
  }
});

export const deleteMechanic = createAsyncThunk('mechanics/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/mechanics/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete mechanic');
  }
});

const mechanicSlice = createSlice({
  name: 'mechanics',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    socketMechanicStatus: (state, action) => {
      const idx = state.items.findIndex((m) => m._id === action.payload._id);
      if (idx !== -1) state.items[idx] = action.payload;
      else state.items.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMechanics.pending, (state) => { state.loading = true; })
      .addCase(fetchMechanics.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMechanics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createMechanic.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateMechanic.fulfilled, (state, action) => {
        const idx = state.items.findIndex((m) => m._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteMechanic.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m._id !== action.payload);
      });
  },
});

export const { socketMechanicStatus } = mechanicSlice.actions;
export default mechanicSlice.reducer;
