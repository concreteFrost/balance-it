import { BaseEdgeData } from "@/src/shared/types/flow.types";
import { EdgesSlice } from "@/src/store/slices/edge.slice";
import {
  getEdgeCenter,
  type EdgeProps,
  getSmoothStepPath,
} from "@xyflow/react";
import { useStore } from "@/src/store";

import { ReactNode, useEffect } from "react";
import { useRef } from "react";
import { handleAnimate } from "@/src/utils/animation/animation.utils";

interface BaseEdgeProps {
  base: EdgeProps;
  data: BaseEdgeData;
  children: ReactNode;
}

export default function BaseEdge({ base, data, children }: BaseEdgeProps) {
  const { updateEdgeData } = useStore((state: EdgesSlice) => state);

  const pathRef = useRef<SVGPathElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  const [edgePath] = getSmoothStepPath({
    sourceX: base.sourceX,
    sourceY: base.sourceY,
    targetX: base.targetX,
    targetY: base.targetY,
  });

  const [edgeCenterX, edgeCenterY] = getEdgeCenter({
    sourceX: base.sourceX,
    sourceY: base.sourceY,
    targetX: base.targetX,
    targetY: base.targetY,
  });

  useEffect(() => {
    if (!data.isOperating) return;

    handleAnimate(pathRef, circleRef, () =>
      updateEdgeData(base.id, { isOperating: false })
    );
  }, [edgePath, data.isOperating]);

  return (
    <>
      <path
        ref={pathRef}
        id={base.id}
        className="react-flow__edge-path stroke-3!"
        d={edgePath}
        markerEnd={base.markerEnd}
      />

      {data.isOperating && <circle ref={circleRef} r={10} fill="#ff0073" />}

      <foreignObject
        width={200}
        height={50}
        x={edgeCenterX}
        y={edgeCenterY - 50}
        className="pointer-events-none"
      >
        <div className="text-ellipsis overflow-x-hidden">
          <span>{base.label}</span>
        </div>
      </foreignObject>
      {children}
    </>
  );
}
