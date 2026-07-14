import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  hcpName: "",
  attendees: "",
  topicsDiscussed: "",
  outcomes: "",
  time: "",

  hcpId: "hcp-001",

  interactionType: "Meeting",

  channel: "Field Visit",

  date: new Date().toISOString().slice(0, 10),

  productsDiscussed: [],

  sentiment: "",

  samplesDistributed: 0,

  followUpAction: "",

  followUpDate: "",

  notes: "",

  status: "draft",

  fieldSources: {}
};
const interactionSlice = createSlice({
  name: 'interaction',
  initialState,
  reducers: {
    setField(state, action) {
      const { field, value, source = 'form' } = action.payload;
      state[field] = value;
      state.fieldSources[field] = source;
      state.status = 'draft';
    },
    toggleProduct(state, action) {
      const product = action.payload;
      const idx = state.productsDiscussed.indexOf(product);
      if (idx >= 0) state.productsDiscussed.splice(idx, 1);
      else state.productsDiscussed.push(product);
      state.fieldSources.productsDiscussed = 'form';
      state.status = 'draft';
    },
    applyAgentUpdates(state, action) {
      // merges entity-extraction output from the LangGraph agent
      const updates = action.payload;
      Object.entries(updates).forEach(([field, value]) => {
        state[field] = value;
        state.fieldSources[field] = 'ai';
      });
      state.status = 'draft';
    },
    markLogged(state) {
      state.status = 'logged';
    },
    resetInteraction(state) {
      return { ...initialState, hcpId: state.hcpId };
    },
    setHcp(state, action) {
      state.hcpId = action.payload;
    }
  }
});

export const {
  setField,
  toggleProduct,
  applyAgentUpdates,
  markLogged,
  resetInteraction,
  setHcp
} = interactionSlice.actions;

export default interactionSlice.reducer;
