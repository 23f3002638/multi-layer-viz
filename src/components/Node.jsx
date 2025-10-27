import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const NodeWrapper = styled(motion.div)`
  position: absolute;
  top: ${(props) => props.pos.y};
  left: ${(props) => props.pos.x};
  transform: translate(-50%, -50%); 
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* Use custom size from config, or default to 220px */
  width: ${(props) => props.width || '220px'};
  height: ${(props) => props.height || '220px'};
  border-radius: 50%;
  
  background-color: ${(props) => props.color};
  color: #ffffff;
  
  /* Font size adjusts slightly for bigger nodes */
  font-size: ${(props) => (props.width ? '1.2rem' : '1.3rem')};
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  
  text-align: center;
  padding: 20px;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.2);
  user-select: none;
`;

function Node({ node, onZoomIn, setHoveredNodeId, isHovered, isDimmed }) {

  // Handles scrolling UP on the node (US-001)
  const handleWheel = (e) => {
    if (e.deltaY < 0) { // Scrolling UP
      e.preventDefault(); 
      e.stopPropagation(); 
      onZoomIn(node.id);
    }
  };

  // Handles Left-Clicking on the node (US-001)
  const handleClick = () => {
    onZoomIn(node.id);
  };

  return (
    <NodeWrapper
      color={node.color}
      pos={node.position}
      // Pass width and height props
      width={node.width} 
      height={node.height}
      
      onWheel={handleWheel}
      onClick={handleClick}
      
      // This stops the layer from dragging when you interact with the node
      onPointerDown={(e) => e.stopPropagation()}
      
      onMouseEnter={() => setHoveredNodeId(node.id)}
      onMouseLeave={() => setHoveredNodeId(null)}

      animate={{ 
        opacity: isDimmed ? 0.3 : 1,
        scale: isHovered ? 1.1 : 1,
        boxShadow: isHovered 
          ? '0 20px 40px rgba(0,0,0,0.3)' 
          : '0 10px 25px rgba(0, 0, 0, 0.2)',
      }}
      whileTap={{ scale: 0.9, opacity: 0.8 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {node.label}
    </NodeWrapper>
  );
}

export default Node;