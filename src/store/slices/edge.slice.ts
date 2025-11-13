import { StateCreator } from "zustand";
import {
  Edge,
  EdgeChange,
  Connection,
  addEdge,
  applyEdgeChanges,
} from "@xyflow/react";
import { FunctionType } from "@/src/shared/enums/flow.enums";
import { initialEdges } from "@/src/mock/nodes";

export type EdgesSlice = {
  edges: Edge[];
  selectedEdge: Edge | null;

  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  deleteEdge: (edgeId: string) => void;
  setSelectedEdge: () => void;
  resetSelectedEdge: () => void;

  updateEdgeLabel: (id: string, val: string) => void;
  updateEdgeData: (id: string, patch: Partial<Edge["data"]>) => void;
  updateEdgeType: (id: string, type: FunctionType) => void;
};

export const createEdgesSlice: StateCreator<EdgesSlice, [], [], EdgesSlice> = (
  set,
  get
) => ({
  edges: initialEdges,
  selectedEdge: null,
  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),
  onConnect: (connection) => {
    const newConnection = {
      ...connection,
      type: FunctionType.Number,
      data: {
        weight: 0,
      },
      label: "",
    };
    set({ edges: addEdge(newConnection, get().edges) });
  },
  deleteEdge: (edgeId) =>
    set({ edges: get().edges.filter((e) => e.id !== edgeId) }),

  setSelectedEdge: () => {
    const selected = get().edges.find((x) => x.selected);
    set({ selectedEdge: selected ? selected : null });
  },
  resetSelectedEdge: () => {
    set({
      selectedEdge: null,
      edges: get().edges.map((e: Edge) => {
        return { ...e, selected: false };
      }),
    });
  },

  updateEdgeLabel: (id: string, val: string) => {
    set({
      edges: get().edges.map((e) => (e.id === id ? { ...e, label: val } : e)),
      selectedEdge: {
        ...get().selectedEdge!,
        label: val,
      },
    });
  },

  updateEdgeData: (id: string, patch: Partial<Edge["data"]>) => {
    set({
      edges: get().edges.map((e) =>
        e.id === id ? { ...e, data: { ...e.data, ...patch } } : e
      ),
      selectedEdge: {
        ...get().selectedEdge!,
        data: { ...get().selectedEdge?.data, ...patch },
      },
    });
  },

  updateEdgeType: (id: string, type: FunctionType) => {
    set({
      edges: get().edges.map((e) => (e.id === id ? { ...e, type: type } : e)),
      selectedEdge: {
        ...get().selectedEdge!,
        type: type,
      },
    });
  },
});
