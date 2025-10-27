import React, { useState } from 'react';
import { config } from './data/config';
import Visualization from './components/Visualization';
import Controls from './components/Controls';

function App() {
  const [data] = useState(config);

  const [history, setHistory] = useState([
    {
      layerId: data.entry.layerId,
      color: data.entry.color,
      name: data.layers[data.entry.layerId].name,
    },
  ]);

  const currentView = history[history.length - 1];
  const currentLayer = data.layers[currentView.layerId];

  // Renamed from handleNodeClick for clarity
  const handleZoomIn = (nodeId) => {
    const node = data.nodes[nodeId];
    if (!node.childLayerId) return; 
    const childLayer = data.layers[node.childLayerId];
    const newView = {
      layerId: childLayer.id,
      color: node.color,
      name: childLayer.name,
    };
    setHistory([...history, newView]);
  };

  // This function is for zooming out
  const handleZoomOut = (e) => {
    e.preventDefault(); 
    if (history.length <= 1) return;
    setHistory(history.slice(0, -1));
  };

  // == US-002: Home Button ==
  const handleHomeClick = () => {
    setHistory(history.slice(0, 1));
  };

  // == US-003: Layer Navigation via Bubbles ==
  const handleBubbleClick = (index) => {
    setHistory(history.slice(0, index + 1));
  };

  return (
    <>
      <Controls
        history={history}
        onHomeClick={handleHomeClick}
        onBubbleClick={handleBubbleClick}
      />
      <Visualization
        data={data}
        currentLayer={currentLayer}
        currentView={currentView}
        onZoomIn={handleZoomIn} // Pass the zoom-in function
        onZoomOut={handleZoomOut} // Pass the zoom-out function
      />
    </>
  );
}

export default App;