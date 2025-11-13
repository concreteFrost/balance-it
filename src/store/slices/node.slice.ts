import { StateCreator } from "zustand";
import { Node, NodeChange, applyNodeChanges } from "@xyflow/react";
import { initialNodes } from "@/src/mock/nodes";

export type NodesSlice = {
  nodes: Node[];
  selectedNode: Node | null;

  setNodes: (node: Node) => void;
  onNodesChange: (changes: NodeChange[]) => void;

  setSelectedNode: () => void;
  resetSelectedNode: () => void;

  updateNodeData: (id: string, patch: Partial<Node["data"]>) => void;
};

export const createNodesSlice: StateCreator<NodesSlice, [], [], NodesSlice> = (
  set,
  get
) => ({
  nodes: initialNodes,
  selectedNode: null,

  setNodes: (node) => set({ nodes: [...get().nodes, node] }),

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) }),

  setSelectedNode: () => {
    const selected = get().nodes.find((x) => x.selected);
    set({ selectedNode: selected ? selected : null });
  },
  resetSelectedNode: () => {
    set({
      selectedNode: null,
      nodes: get().nodes.map((n: Node) => {
        return { ...n, selected: false };
      }),
    });
  },

  updateNodeData: (id: string, patch: Partial<Node["data"]>) => {
    set({
      nodes: get().nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...patch } } : n
      ),
      selectedNode: {
        ...get().selectedNode!,
        data: { ...get().selectedNode?.data, ...patch },
      },
    });
  },
});
