export type NodeType = "source" | "pool" | "drain" | "gate";

export type BaseNodeProps = {
  value: number | null;
  strokeColor: string;
  fillColor: string;
  label: string;
};

export type BaseEdgeData = {
  weight: number;
  isOperating: boolean;
};
