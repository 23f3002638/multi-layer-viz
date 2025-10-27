export const config = {
  nodes: {
    // --- LAYER 1 NODE ---
    'water-cycle': {
      id: 'water-cycle',
      label: '💧 Water Cycle',
      color: 'rgba(116, 185, 255, 0.8)', // Soft Blue
      position: { x: '50%', y: '50%' },
      childLayerId: 'layer2', // Points to Layer 2
    },

    // --- LAYER 2 NODES ---
    'what-is-it': {
      id: 'what-is-it',
      label: 'What is it?',
      color: 'rgba(162, 155, 254, 0.8)', // Soft Purple
      position: { x: '30%', y: '45%' },
      childLayerId: 'whatIsItLayer', // Points to a 3rd layer
    },
    '4-levels': {
      id: '4-levels',
      label: '④ Levels',
      color: 'rgba(250, 177, 160, 0.8)', // Light Red
      position: { x: '70%', y: '45%' },
      childLayerId: 'levelsLayer', // Points to a different 3rd layer
    },

    // --- LAYER 3 (Branch 1) NODE ---
    'definition': {
      id: 'definition',
      label: 'The continuous movement of water on, above, and below the surface of the Earth.',
      color: 'rgba(162, 155, 254, 0.8)', // NEW: More attractive color
      position: { x: '50%', y: '50%' },
      width: '300px',  // NEW: Custom width
      height: '300px', // NEW: Custom height
      childLayerId: null, 
    },

    // --- LAYER 3 (Branch 2) NODES ---
    'evaporation': {
      id: 'evaporation',
      label: '1. Evaporation',
      color: 'rgba(85, 239, 196, 0.8)', // Mint
      position: { x: '75%', y: '25%' },
      childLayerId: null, // No child for this one
    },
    'condensation': {
      id: 'condensation',
      label: '2. Condensation',
      color: 'rgba(255, 234, 167, 0.8)', // Light Yellow
      position: { x: '75%', y: '75%' },
      childLayerId: null, // No child for this one
    },
    'precipitation': {
      id: 'precipitation',
      label: '3. Precipitation',
      color: 'rgba(129, 236, 236, 0.8)', // Cyan
      position: { x: '25%', y: '75%' },
      childLayerId: 'precipitationLayer', // NEW: Points to 4th Layer!
    },
    'collection': {
      id: 'collection',
      label: '4. Collection',
      color: 'rgba(253, 163, 163, 0.8)', // Pink
      position: { x: '25%', y: '25%' },
      childLayerId: null, // No child for this one
    },
    
    // --- (NEW!) LAYER 4 NODE ---
    'precipitation-details': {
      id: 'precipitation-details',
      label: 'Precipitation is any liquid or frozen water that forms in the atmosphere and falls back to the Earth. It comes in many forms, like rain, sleet, and snow.',
      color: 'rgba(129, 236, 236, 0.8)', // Same as parent node
      position: { x: '50%', y: '50%' },
      width: '350px',  // NEW: Custom width
      height: '350px', // NEW: Custom height
      childLayerId: null,
    },
  },
  
  layers: {
    // --- LAYER 1 ---
    'root': {
      id: 'root',
      name: 'Water Cycle',
      nodeIds: ['water-cycle'],
      title: '', 
      backgroundColor: 'transparent',
    },
    
    // --- LAYER 2 ---
    'layer2': {
      id: 'layer2',
      name: 'Explore',
      nodeIds: ['what-is-it', '4-levels'],
      title: 'Water Cycle',
      titleColor: '#FFFFFF',
    },

    // --- LAYER 3 (Branch 1) ---
    'whatIsItLayer': {
      id: 'whatIsItLayer',
      name: 'What is it?',
      nodeIds: ['definition'],
      title: 'What is the Water Cycle?',
      titleColor: '#FFFFFF',
    },

    // --- LAYER 3 (Branch 2) ---
    'levelsLayer': {
      id: 'levelsLayer',
      name: '4 Levels',
      nodeIds: ['evaporation', 'condensation', 'precipitation', 'collection'],
      title: 'The 4 Levels',
      titleColor: '#FFFFFF',
    },
    
    // --- (NEW!) LAYER 4 ---
    'precipitationLayer': {
      id: 'precipitationLayer',
      name: 'Precipitation',
      nodeIds: ['precipitation-details'],
      title: 'What is Precipitation?',
      titleColor: '#FFFFFF',
    },
  },

  // We define the starting point
  entry: {
    layerId: 'root',
    color: 'transparent',
  },
};