"use client";
import { Node, Panel } from "@xyflow/react";
import clsx from "clsx";
import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import LabelSection from "../SidebarSections/Label.section";
import StyleSection from "../SidebarSections/Style.section";
import { useStore } from "@/src/store";
import { NodesSlice } from "@/src/store/slices/node.slice";

export default function NodeProps({ node }: { node: Node }) {
  const { updateNodeData } = useStore<NodesSlice>((state: NodesSlice) => state);

  function handleUpdateLabel(e: React.ChangeEvent<HTMLInputElement>) {
    updateNodeData(node.id, { label: e.target.value });
  }
  return (
    <Panel
      position="top-right"
      className={clsx(
        flowNavStyles.default.wrapper,
        "h-full w-70 m-auto! flex flex-col "
      )}
    >
      <header className="px-3 py-2 font-bold">{node.type}</header>
      <div
        className={clsx(
          flowNavStyles.default.sectionContainer,
          "border-b border-b-stone-200"
        )}
      >
        <LabelSection
          label={node.data.label as string}
          onChange={handleUpdateLabel}
        />
      </div>

      <div className={flowNavStyles.default.sectionContainer}>
        <StyleSection color={node.data.color as string} id={node.id} />
      </div>
    </Panel>
  );
}
