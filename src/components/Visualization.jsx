import React from 'react';
import { AnimatePresence } from 'framer-motion';
import Layer from './Layer';

function Visualization({
  data,
  currentLayer,
  currentView,
  onZoomIn, // Changed from onNodeClick
  onZoomOut,
}) {
  return (
    <AnimatePresence>
      <Layer
        key={currentLayer.id}
        layer={currentLayer}
        nodes={data.nodes}
        originColor={currentView.color}
        onZoomIn={onZoomIn} // Pass prop down
        onZoomOut={onZoomOut} // Pass prop down
      />
    </AnimatePresence>
  );
}

export default Visualization;