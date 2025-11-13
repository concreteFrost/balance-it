import { memo, useMemo } from "react";
import { useStore } from "@/src/store";
import { NodesSlice } from "@/src/store/slices/node.slice";
import { EdgesSlice } from "@/src/store/slices/edge.slice";
import { Panel } from "@xyflow/react";
import FlowTools from "@components/layout/Sidebar/FlowTools/FlowTools.component";
import FlowProps from "@components/layout/Sidebar/FlowProps/FlowProps.component";
import NodeProps from "@components/layout/Sidebar/NodeProps/NodeProps.component";
import EdgeProps from "@components/layout/Sidebar/EdgeProps/EdgeProps.component";
import { ExecutorSlice } from "@/src/store/slices/executor.slice";

function Toolbars() {
  const selectedNode = useStore((state: NodesSlice) => state.selectedNode);
  const selectedEdge = useStore((state: EdgesSlice) => state.selectedEdge);
  const { runCode } = useStore((state: ExecutorSlice) => state);

  const activePanel = useMemo(() => {
    if (selectedNode) {
      return <MemoizedNodeProps node={selectedNode} />;
    }
    if (selectedEdge) {
      return <MemoizedEdgeProps edge={selectedEdge} />;
    }
    return <MemoizedFlowProps />;
  }, [selectedNode, selectedEdge]);

  return (
    <>
      <Panel position="top-center">
        <button onClick={runCode}>PLAY</button>
      </Panel>
      <MemoizedFlowTools />
      {activePanel}
    </>
  );
}

const MemoizedFlowTools = memo(FlowTools);
const MemoizedFlowProps = memo(FlowProps);
const MemoizedNodeProps = memo(NodeProps);
const MemoizedEdgeProps = memo(EdgeProps);

export default memo(Toolbars);
