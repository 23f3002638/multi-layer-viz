import React from 'react';
import styled from 'styled-components';

const ControlContainer = styled.div`
  position: absolute;
  top: 30px;
  left: 30px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  
  /* "glassmorphism" effect */
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;

const ControlButton = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.2);
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.5);
    transform: scale(1.1);
  }
`;

const Bubble = styled(ControlButton)`
  font-size: 0.8rem;
  font-weight: bold;

  background: ${(props) => (props.$isActive ? 'white' : 'rgba(0,0,0,0.2)')};
  color: ${(props) => (props.$isActive ? 'black' : 'white')};
`;

function Controls({ history, onHomeClick, onBubbleClick }) {
  return (
    <ControlContainer>
      <ControlButton title="Home" onClick={onHomeClick}>
        🏠
      </ControlButton>

      {history.length > 1 &&
        history.map((layer, index) => (
          <Bubble
            key={layer.layerId}
            title={layer.name}
            onClick={() => onBubbleClick(index)}
            $isActive={index === history.length - 1}
          >
            {index === 0 ? 'Root' : index}
          </Bubble>
        ))}
    </ControlContainer>
  );
}

export default Controls;