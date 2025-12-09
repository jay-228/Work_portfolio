// components/CustomCursor.js
import React, { useState, useEffect } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const [buttonHovered, setButtonHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseEnter = () => {
      setHidden(false);
    };

    const handleMouseDown = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 150);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    // Add hover effects for links and buttons
    const linkElements = document.querySelectorAll('a, button, [role="button"]');
    
    const handleLinkMouseEnter = () => {
      setLinkHovered(true);
    };
    
    const handleLinkMouseLeave = () => {
      setLinkHovered(false);
    };
    
    const handleButtonMouseEnter = () => {
      setButtonHovered(true);
    };
    
    const handleButtonMouseLeave = () => {
      setButtonHovered(false);
    };

    linkElements.forEach(el => {
      if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') {
        el.addEventListener('mouseenter', handleButtonMouseEnter);
        el.addEventListener('mouseleave', handleButtonMouseLeave);
      } else {
        el.addEventListener('mouseenter', handleLinkMouseEnter);
        el.addEventListener('mouseleave', handleLinkMouseLeave);
      }
    });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      
      linkElements.forEach(el => {
        if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') {
          el.removeEventListener('mouseenter', handleButtonMouseEnter);
          el.removeEventListener('mouseleave', handleButtonMouseLeave);
        } else {
          el.removeEventListener('mouseenter', handleLinkMouseEnter);
          el.removeEventListener('mouseleave', handleLinkMouseLeave);
        }
      });
    };
  }, []);

  const cursorClasses = `
    cursor 
    ${hidden ? 'cursor--hidden' : ''} 
    ${clicked ? 'cursor--clicked' : ''}
    ${linkHovered ? 'cursor--link-hovered' : ''}
    ${buttonHovered ? 'cursor--button-hovered' : ''}
  `;

  return (
    <>
      <div 
        className={cursorClasses}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      <div 
        className="cursor-follower"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  );
};

export default CustomCursor;