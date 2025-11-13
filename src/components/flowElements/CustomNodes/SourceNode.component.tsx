"use client";
import { BaseNodeProps } from "@/src/shared/types/flow.types";
import { Handle, Position } from "@xyflow/react";
import BaseNode from "./BaseNode.component";

export default function SourceNode({
  selected,
  data,
}: {
  selected: boolean;
  data: BaseNodeProps;
}) {
  return (
    <BaseNode node={data}>
      <svg width="100" height="100">
        <polygon
          points="50,10 90,90 10,90"
          fill={data.fillColor}
          stroke={data.strokeColor}
          strokeWidth={
            selected
              ? "var(--stroke-width-outline)"
              : "var(--stroke-width-normal)"
          }
        />
      </svg>

      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: data.strokeColor, width: 15, height: 15 }}
      />
    </BaseNode>
  );
}
