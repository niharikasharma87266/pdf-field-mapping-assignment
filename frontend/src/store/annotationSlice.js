import { createSlice } from "@reduxjs/toolkit";

const annotationSlice = createSlice({
  name: "annotations",
  initialState: {
    list: [],
    selectedPdf: null, //  add selected PDF
  },
  reducers: {
    addAnnotation: (state, action) => {
      state.list.push(action.payload);
    },
    clearAnnotations: (state) => {
      state.list = [];
      state.selectedPdf = null;
    },
    setPdf: (state, action) => {
      state.selectedPdf = action.payload; //  save selected PDF
    },
  },
});

export const { addAnnotation, clearAnnotations, setPdf } = annotationSlice.actions;
export default annotationSlice.reducer;
