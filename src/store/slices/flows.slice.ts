import { StateCreator } from "zustand";

export type FlowSlice = {
  flowName: string;
  flowDescription: string;
  setFlowName: (val: string) => void;
  setFlowDescription: (val: string) => void;
};

export const createFlowSlice: StateCreator<FlowSlice, [], [], FlowSlice> = (
  set
) => ({
  flowName: "",
  flowDescription: "",
  setFlowName: (val) => set({ flowName: val }),
  setFlowDescription: (val) => set({ flowDescription: val }),
});
