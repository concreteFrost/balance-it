// FlowTools.tsx
"use client";
import Drain from "@components/graphics/Nodes/Drain.component";
import Gate from "@components/graphics/Nodes/Gate.component";
import Pool from "@components/graphics/Nodes/Pool.component";
import Source from "@components/graphics/Nodes/Source.component";
import { NodeType } from "@/src/shared/types/flow.types";
import React, { ReactNode } from "react";
import { Panel } from "@xyflow/react";
import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import clsx from "clsx";

export default function FlowTools() {
  const onDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: NodeType
  ) => {
    event.dataTransfer.setData("nodeType", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <Panel
      position="top-left"
      className={clsx(
        flowNavStyles.default.wrapper,
        "w-20 flex flex-col items-center gap-4 h-fit! py-3"
      )}
    >
      <header className="text-center font-semibold mb-2">Tools</header>
      {/* Source */}
      <ToolElementWrapper nodeType="source" onDragStart={onDragStart}>
        <Source />
      </ToolElementWrapper>
      {/* Pool */}
      <ToolElementWrapper nodeType="pool" onDragStart={onDragStart}>
        <Pool />
      </ToolElementWrapper>
      {/* Drain */}
      {/* <ToolElementWrapper nodeType="drain" onDragStart={onDragStart}>
          <Drain />
        </ToolElementWrapper> */}
      {/* Gate */}
      {/* <ToolElementWrapper nodeType="gate" onDragStart={onDragStart}>
          <Gate />
        </ToolElementWrapper> */}
    </Panel>
  );
}

function ToolElementWrapper({
  nodeType,
  onDragStart,
  children,
}: {
  nodeType: NodeType;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, node: NodeType) => void;
  children: ReactNode;
}) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, nodeType)}
      className="flex flex-col items-center cursor-grab"
    >
      {children}
      <span className="text-xs mt-1 text-gray-600">{nodeType}</span>
    </div>
  );
}
