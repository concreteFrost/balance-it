import { getEdgeCenter, type EdgeProps } from "@xyflow/react";
import BaseEdge from "./BaseEdge.component";
import { BaseEdgeData } from "@/src/shared/types/flow.types";

const foreignObjectSize = 60;

export default function NumberEdge(props: EdgeProps) {
  const [edgeCenterX, edgeCenterY] = getEdgeCenter({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    targetX: props.targetX,
    targetY: props.targetY,
  });

  return (
    <BaseEdge base={props as EdgeProps<any>} data={props.data as BaseEdgeData}>
      <foreignObject
        width={foreignObjectSize}
        height={foreignObjectSize}
        x={edgeCenterX - foreignObjectSize / 2}
        y={edgeCenterY - foreignObjectSize / 2}
      >
        <div className="absolute top-2 left-2 flex justify-center border-2 rounded-2xl w-12 h-10  items-center bg-white font-bold">
          <span>{String(props.data!.weight)}</span>
        </div>
      </foreignObject>
    </BaseEdge>
  );
}
