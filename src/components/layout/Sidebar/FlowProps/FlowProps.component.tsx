"use client";
import { Panel } from "@xyflow/react";
import clsx from "clsx";
import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import { useStore } from "@/src/store";
import { FlowSlice } from "@/src/store/slices/flows.slice";
import { inputStyles } from "@/src/shared/themes/input.theme";

export default function FlowProps() {
  const { flowName, flowDescription, setFlowName, setFlowDescription } =
    useStore((state: FlowSlice) => state);

  return (
    <Panel
      position="top-right"
      className={clsx(
        flowNavStyles.default.wrapper,
        "h-full w-70 m-auto! flex flex-col "
      )}
    >
      <div
        className={clsx(
          flowNavStyles.default.sectionContainer,
          "border-b border-b-stone-200"
        )}
      >
        <label htmlFor="name">Flow name</label>
        <input
          id="name"
          name="name"
          type="text"
          className={clsx(inputStyles.default.input, "w-full")}
          placeholder="flow name"
          value={flowName}
          onChange={(e) => setFlowName(e.target.value)}
        />
      </div>

      <div className={flowNavStyles.default.sectionContainer}>
        <label htmlFor="description">Description</label>
        <textarea
          value={flowDescription}
          onChange={(e) => setFlowDescription(e.target.value)}
          className={clsx(inputStyles.default.textArea, "max-h-80 min-h-20")}
          id="descripiton"
        ></textarea>
      </div>
    </Panel>
  );
}
