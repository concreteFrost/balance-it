import { useCallback } from "react";
import { BaseNodeProps } from "../shared/types/flow.types";
import { useReactFlow, Node } from "@xyflow/react";
import { v4 as uuid } from "uuid";

function useDrag(
  setNodes: (Node: Node<any>) => void,
  setSelectedNode: () => void,
  resetSelectedNode: () => void,
  resetSelectedEdge: () => void
) {
  const { screenToFlowPosition } = useReactFlow();

  const onDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    event.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData("nodeType");

      if (nodeType === null) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      resetSelectedNode();
      resetSelectedEdge();

      const newNode: Node<BaseNodeProps> = {
        id: uuid(),
        type: nodeType,
        selected: true,
        position,
        data: {
          value: null,
          strokeColor: "var(--color-node-stroke)",
          fillColor: "var(--color-node-fill",
          label: "",
        },
      };

      setNodes(newNode);
      setSelectedNode();
    },
    [screenToFlowPosition, setNodes, setSelectedNode]
  );

  return { onDragOver, onDragStart, onDrop };
}

export default useDrag;
