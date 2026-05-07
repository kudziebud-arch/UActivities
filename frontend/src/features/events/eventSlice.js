import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

const initialState = {
  events: [],
  selectedEvent: null,
  leaderboard: [],
  status: 'idle',
  error: null,
};

export const fetchEvents = createAsyncThunk('events/fetchEvents', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/events');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Unable to load events');
  }
});

export const fetchEventById = createAsyncThunk('events/fetchEventById', async (id, { rejectWithValue }) => {
  try {
    const response = await api.get(`/events/${id}`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Unable to load event');
  }
});

export const fetchLeaderboard = createAsyncThunk('events/fetchLeaderboard', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/events/leaderboard');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Unable to load leaderboard');
  }
});

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchEvents.fulfilled, (state, action) => { state.status = 'succeeded'; state.events = action.payload; })
      .addCase(fetchEvents.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(fetchEventById.fulfilled, (state, action) => { state.selectedEvent = action.payload; })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => { state.leaderboard = action.payload; });
  },
});

export default eventSlice.reducer;
