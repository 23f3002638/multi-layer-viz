import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import Node from './Node';

// Set to 2.5-second duration, as you requested.
const layerVariants = {
  enter: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 2.5, // <-- YOUR 2.5s DURATION
      ease: [0.48, 0.15, 0.25, 0.96],
    },
  },
  exit: {
    opacity: 0,
    scale: 5, 
    transition: {
      duration: 2.5, // <-- YOUR 2.5s DURATION
      ease: [0.48, 0.15, 0.25, 0.96],
    },
  },
};

const LayerContainer = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: ${(props) => props.bgColor};
`;

// This container holds the nodes and is draggable ("pannable")
const NodeContainer = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const LayerTitle = styled.h1`
  position: absolute;
  top: 5%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 3.5rem;
  font-weight: 800;
  color: ${(props) => props.color};
  opacity: 0.7;
  pointer-events: none; 
  text-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
`;

function Layer({ layer, nodes, originColor, onZoomIn, onZoomOut }) {
  const layerNodes = layer.nodeIds.map((nodeId) => nodes[nodeId]);
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  // Handles scrolling DOWN on the main layer (US-001)
  const handleWheel = (e) => {
    if (e.deltaY > 0) {
      e.preventDefault();
      onZoomOut(e);
    }
  };

  // Handles Right-Clicking to zoom out (US-001)
  const handleContextMenu = (e) => {
    e.preventDefault();
    onZoomOut(e);
  };

  return (
    <LayerContainer
      bgColor={originColor}
      variants={layerVariants}
      initial={{ opacity: 0, scale: 0.1 }} 
      animate="enter"
      exit="exit"
      onWheel={handleWheel}
      onContextMenu={handleContextMenu}
    >
      {layer.title && (
        <LayerTitle color={layer.titleColor}>{layer.title}</LayerTitle>
      )}

      {/* Wrap the nodes in the pannable container */}
      <NodeContainer
        drag="true" // This enables panning!
        dragMomentum={false}
        onMouseLeave={() => setHoveredNodeId(null)}
      >
        {layerNodes.map((node) => (
          <Node 
            key={node.id} 
            node={node} 
            onZoomIn={onZoomIn} 
            setHoveredNodeId={setHoveredNodeId}
            isHovered={hoveredNodeId === node.id}
            isDimmed={hoveredNodeId !== null && hoveredNodeId !== node.id}
          />
        ))}
      </NodeContainer>
    </LayerContainer>
  );
}

export default Layer;