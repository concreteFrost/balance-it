"use client";
import { baseNode } from "@/src/shared/themes/node.theme";
import { BaseNodeProps } from "@/src/shared/types/flow.types";
import { ReactNode } from "react";

export default function BaseNode({
  node,
  children,
}: {
  node: BaseNodeProps;
  children: ReactNode;
}) {
  return (
    <div style={{ width: 100, height: 100, position: "relative" }}>
      {children}

      {/* Центрируем текст по горизонтали и вертикали */}
      <div className={baseNode.default.wrapper}>
        <span className={baseNode.default.label}>{node.label}</span>
      </div>
    </div>
  );
}
