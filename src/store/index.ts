import { create } from "zustand";
import { createFlowSlice, FlowSlice } from "./slices/flows.slice";
import { createNodesSlice, NodesSlice } from "./slices/node.slice";
import { createEdgesSlice, EdgesSlice } from "./slices/edge.slice";
import { createExecutorSlice, ExecutorSlice } from "./slices/executor.slice";

export type StoreState = FlowSlice & NodesSlice & EdgesSlice & ExecutorSlice;

export const useStore = create<StoreState>()((...a) => ({
  ...createFlowSlice(...a),
  ...createNodesSlice(...a),
  ...createEdgesSlice(...a),
  ...createExecutorSlice(...a),
}));
