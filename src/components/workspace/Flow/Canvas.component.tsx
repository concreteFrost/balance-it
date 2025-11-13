"use client";
import { useShallow } from "zustand/react/shallow";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  ReactFlowProvider,
  Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { StoreState, useStore } from "@src/store/index";
import SourceNode from "@components/flowElements/CustomNodes/SourceNode.component";
import useDrag from "@/src/hooks/useDrag.hooks";
import PoolNode from "@components/flowElements/CustomNodes/PoolNode.component";
import Toolbars from "./Toolbars.component";
import NumberEdge from "@components/flowElements/CustomEdges/NumberEdge.component";
import ChanceEdge from "@components/flowElements/CustomEdges/ChanceEdge.component";
import DiceEdge from "../../flowElements/CustomEdges/DiceEdge.component";

const selector = (state: StoreState) => ({
  nodes: state.nodes,
  edges: state.edges,
  setSelectedNode: state.setSelectedNode,
  resetSelectedNode: state.resetSelectedNode,
  setSelectedEdge: state.setSelectedEdge,
  resetSelectedEdge: state.resetSelectedEdge,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  setNodes: state.setNodes,
});

const nodeTypes = {
  source: SourceNode,
  pool: PoolNode,
};

const edgeTypes = {
  number: NumberEdge,
  chance: ChanceEdge,
  dice: DiceEdge,
};

function Canvas() {
  const {
    nodes,
    edges,
    setSelectedEdge,
    resetSelectedEdge,
    setSelectedNode,
    resetSelectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setNodes,
  } = useStore(useShallow(selector));

  const { onDragStart, onDragOver, onDrop } = useDrag(
    setNodes,
    setSelectedNode,
    resetSelectedNode,
    resetSelectedEdge
  );

  function handleNodeSelect() {
    resetSelectedEdge();
    setSelectedNode();
  }

  function handleEdgeSelect() {
    resetSelectedNode();
    setSelectedEdge();
  }

  function handlePanelClick() {
    resetSelectedEdge();
    resetSelectedNode();
  }

  return (
    <>
      <div
        style={{ width: "100vw", height: "100vh" }}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          snapToGrid={true}
          snapGrid={[20, 20]}
          onEdgeClick={handleEdgeSelect}
          onNodeClick={handleNodeSelect}
          onPaneClick={handlePanelClick}
        >
          <Background variant={BackgroundVariant.Cross} />
        </ReactFlow>
      </div>
    </>
  );
}

function FlowWithProvider() {
  return (
    <ReactFlowProvider>
      <Canvas></Canvas>

      <Toolbars />
    </ReactFlowProvider>
  );
}

export default FlowWithProvider;
