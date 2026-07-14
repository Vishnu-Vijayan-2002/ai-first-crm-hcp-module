import { createSlice } from '@reduxjs/toolkit';

// Date/Time always come from the system clock - the AI is never allowed
// to set or reset these (see mockLlmExtract.js / tools.py).
function nowDate() {
  return new Date().toISOString().slice(0, 10);
}
function nowTime() {
  return new Date().toTimeString().slice(0, 5);
}

const initialState = {
  hcpName: "",
  attendees: "",
  topicsDiscussed: "",
  outcomes: "",
  time: nowTime(),

  hcpId: "hcp-001",

  interactionType: "Meeting",

  channel: "Field Visit",

  date: nowDate(),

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
      if (!Array.isArray(state.productsDiscussed)) {
        state.productsDiscussed = [];
      }
      const product = action.payload;
      const idx = state.productsDiscussed.indexOf(product);
      if (idx >= 0) state.productsDiscussed.splice(idx, 1);
      else state.productsDiscussed.push(product);
      state.fieldSources.productsDiscussed = 'form';
      state.status = 'draft';
    },
  applyAgentUpdates(state, action) {
  const updates = action.payload;

  Object.entries(updates).forEach(([field, value]) => {
    if (field === "date" || field === "time") return;
    state[field] = value;
    state.fieldSources[field] = "ai";
  });

  state.status = "draft";
},
    markLogged(state) {
      state.status = 'logged';
    },
    resetInteraction(state) {
      return { ...initialState, date: nowDate(), time: nowTime(), hcpId: state.hcpId };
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