"use client";
import { Edge, Panel } from "@xyflow/react";
import clsx from "clsx";
import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import LabelSection from "../SidebarSections/Label.section";
import { useStore } from "@/src/store";
import { EdgesSlice } from "@/src/store/slices/edge.slice";
import React from "react";
import { FunctionType } from "@/src/shared/enums/flow.enums";
import EdgeTypeSection from "../SidebarSections/Type.section";
import ValueSection from "../SidebarSections/Value.section";

export default function EdgeProps({ edge }: { edge: Edge }) {
  const { updateEdgeType, updateEdgeLabel, updateEdgeData } =
    useStore<EdgesSlice>((state: EdgesSlice) => state);

  function handleUpdateLabel(e: React.ChangeEvent<HTMLInputElement>) {
    updateEdgeLabel(edge.id, e.target.value);
  }

  function handleUpdateType(e: React.ChangeEvent<HTMLSelectElement>) {
    const val = e.target.value as FunctionType;
    updateEdgeType(edge.id, val);
  }

  function handleUpdateWeight(e: React.ChangeEvent<HTMLInputElement>) {
    updateEdgeData(edge.id, { weight: e.target.value });
  }
  return (
    <Panel
      position="top-right"
      className={clsx(
        flowNavStyles.default.wrapper,
        "h-full w-70 m-auto! flex flex-col "
      )}
    >
      <div className={flowNavStyles.default.sectionWithBorderContainer()}>
        <LabelSection
          label={edge.label as string}
          onChange={handleUpdateLabel}
        />
      </div>
      <div className={flowNavStyles.default.sectionWithBorderContainer()}>
        <EdgeTypeSection
          value={edge.type as FunctionType}
          handleChange={handleUpdateType}
        />
      </div>
      <div className={flowNavStyles.default.sectionWithBorderContainer()}>
        <ValueSection
          value={edge.data!.weight as number}
          onChange={handleUpdateWeight}
        ></ValueSection>
      </div>
    </Panel>
  );
}
