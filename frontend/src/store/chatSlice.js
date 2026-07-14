import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockAgentExtract } from '../data/mockLlmExtract';
import { applyAgentUpdates } from './interactionSlice';

const initialState = {
  messages: [
    {
      id: 'm0',
      role: 'agent',
      text:
        "Tell me about the interaction in your own words - e.g. \"Met Dr. Menon in person, discussed Cardivex, she seemed positive, left 4 samples, follow up next week.\""
    }
  ],
  isExtracting: false
};

export const sendChatMessage = createAsyncThunk(
  'chat/sendChatMessage',
  async (utterance, { dispatch, getState }) => {
    const priorState = getState().interaction;
    const updates = await mockAgentExtract(utterance, priorState);
    dispatch(applyAgentUpdates(updates));
    return updates;
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addRepMessage(state, action) {
      state.messages.push({ id: crypto.randomUUID(), role: 'rep', text: action.payload });
    },
    addAgentMessage(state, action) {
      state.messages.push({ id: crypto.randomUUID(), role: 'agent', text: action.payload });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.isExtracting = true;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.isExtracting = false;
        const fields = Object.keys(action.payload).filter((f) => f !== 'notesSummary');
        const summary = fields.length
          ? `Captured: ${fields.join(', ')}. Anything else to add, or shall I save this?`
          : "Got it - noted. Anything else, or should I save this interaction?";
        state.messages.push({ id: crypto.randomUUID(), role: 'agent', text: summary });
      })
      .addCase(sendChatMessage.rejected, (state) => {
        state.isExtracting = false;
        state.messages.push({
          id: crypto.randomUUID(),
          role: 'agent',
          text: "I couldn't process that - could you rephrase?"
        });
      });
  }
});

export const { addRepMessage, addAgentMessage } = chatSlice.actions;
export default chatSlice.reducer;
