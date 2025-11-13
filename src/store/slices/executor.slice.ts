import { StateCreator } from "zustand";
import { StoreState } from "..";
import { Edge, Node } from "@xyflow/react";
import { useStore } from "..";

export type ExecutorSlice = {
  runCode: () => void;
};

export const createExecutorSlice: StateCreator<
  StoreState,
  [],
  [],
  ExecutorSlice
> = (set, get) => ({
  runCode: async () => {
    const edges = get().edges;
    const nodes = get().nodes;

    if (nodes.length === 0) return;

    const nodeMap = new Map(nodes.map((n) => [n.id, n]));
    const outgoingEdgesMap = new Map<string, Edge[]>();
    edges.forEach((e) => {
      if (!outgoingEdgesMap.has(e.source)) outgoingEdgesMap.set(e.source, []);
      outgoingEdgesMap.get(e.source)!.push(e);
    });

    const nodeIdsWithIncoming = new Set(edges.map((e) => e.target));
    const startNodes = nodes.filter((n) => !nodeIdsWithIncoming.has(n.id));
    if (startNodes.length === 0) return;

    const visitedNodes = new Set<string>();

    async function waitEdgeFinish(edgeId: string) {
      return new Promise<void>((resolve) => {
        const unsub = useStore.subscribe((state) => {
          const isOperating = state.edges.find((e) => e.id === edgeId)?.data
            ?.isOperating;
          if (isOperating === false) {
            unsub();
            resolve();
          }
        });
      });
    }

    async function processNode(nodeId: string) {
      if (visitedNodes.has(nodeId)) return;
      visitedNodes.add(nodeId);

      const node = nodeMap.get(nodeId);
      if (!node) return;

      const nodeEdges = outgoingEdgesMap.get(nodeId) || [];

      for (let edge of nodeEdges) {
        if (!edge.data?.isOperating) {
          // запускаем анимацию
          const updatedEdges = edges.map((e) =>
            e.id === edge.id
              ? { ...e, data: { ...e.data, isOperating: true } }
              : e
          );
          set({ edges: updatedEdges });
          // ждём пока isOperating станет false
          await waitEdgeFinish(edge.id);
        }

        // после завершения ребра идём к следующему узлу
        await processNode(edge.target);
      }
    }

    for (let startNode of startNodes) {
      await processNode(startNode.id);
    }
  },
});
