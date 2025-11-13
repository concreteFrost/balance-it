import { BaseNodeProps } from "@/src/shared/types/flow.types";
import BaseNode from "./BaseNode.component";
import { Handle, Position } from "@xyflow/react";

export default function PoolNode({
  selected,
  data,
}: {
  selected: boolean;
  data: BaseNodeProps;
}) {
  return (
    <BaseNode node={data}>
      <svg width="120" height="100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill={data.fillColor}
          stroke={data.strokeColor}
          strokeWidth={
            selected
              ? "var(--stroke-width-outline)"
              : "var(--stroke-width-normal)"
          }
        />
      </svg>
      <div className="absolute inset-0 z-50 flex justify-center items-center font-bold text-4xl">
        <span>{data.value}</span>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: data.strokeColor, width: 15, height: 15 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: data.strokeColor, width: 15, height: 15 }}
      />
    </BaseNode>
  );
}
