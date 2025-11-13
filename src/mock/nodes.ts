import { Edge, Node } from "@xyflow/react";
import { BaseEdgeData, BaseNodeProps } from "../shared/types/flow.types";
import { FunctionType } from "../shared/enums/flow.enums";

export const initialNodes: Array<Node<BaseNodeProps>> = [
  {
    id: "a",
    type: "source",
    selected: false,
    position: {
      x: 100,
      y: 100,
    },
    data: {
      value: null,
      strokeColor: "var(--color-node-stroke)",
      fillColor: "var(--color-node-fill",
      label: "",
    },
  },
  {
    id: "b",
    type: "pool",
    selected: false,
    position: {
      x: 500,
      y: 100,
    },
    data: {
      value: null,
      strokeColor: "var(--color-node-stroke)",
      fillColor: "var(--color-node-fill",
      label: "",
    },
  },
  {
    id: "c",
    type: "pool",
    selected: false,
    position: {
      x: 500,
      y: 500,
    },
    data: {
      value: null,
      strokeColor: "var(--color-node-stroke)",
      fillColor: "var(--color-node-fill",
      label: "",
    },
  },
];

export const initialEdges: Array<Edge> = [
  {
    id: "edge-a-b",
    source: "a",
    target: "b",
    type: FunctionType.Number, // или просто "Function.Number"
    animated: true, // если хочешь анимированную линию
    label: "Function.Number", // подпись (можно убрать)
    data: {
      weight: 5, // кол-во кружков, если используется BaseEdge с анимацией
    },
  },
  {
    id: "edge-b-c",
    source: "b",
    target: "c",
    type: FunctionType.Number, // или просто "Function.Number"
    animated: true, // если хочешь анимированную линию
    label: "Function.Number", // подпись (можно убрать)
    data: {
      weight: 5, // кол-во кружков, если используется BaseEdge с анимацией
    },
  },
];
/*
 const newConnection = {
      ...connection,
      type: FunctionType.Number,
      data: {
        weight: 0,
      },
      label: "",
    };*/

/*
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
      */
