import React, { useState, useRef } from 'react';
import styles from './ImageMagnifier.module.css';

const ImageMagnifier = ({ imageName, image, onImageClick }) => {
  const [position, setPosition] = useState({ xPercent: 0, yPercent: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const lensSize = 100;
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  const handleMouseHover = (e) => {
    if (!isImageLoaded || !imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      setShowMagnifier(false);
      return;
    }

    setCursorPosition({ x, y });
    setPosition({
      xPercent: (x / rect.width) * 100,
      yPercent: (y / rect.height) * 100,
    });

    setShowMagnifier(true);
  };

  const handleClick = (e) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normalizedX = x / rect.width;
    const normalizedY = y / rect.height;

    if (onImageClick) {
      onImageClick({
        x: normalizedX,
        y: normalizedY,
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className={styles.imageMagnifierContainer}
      onMouseMove={handleMouseHover}
      onMouseLeave={() => setShowMagnifier(false)}
      onClick={handleClick}
    >
      <img
        ref={imageRef}
        className={styles.imageMain}
        src={image}
        alt={imageName}
        onLoad={() => setIsImageLoaded(true)}
      />
      {showMagnifier && (
        <div
          style={{
            position: 'absolute',
            left: `${cursorPosition.x - lensSize / 2}px`,
            top: `${cursorPosition.y - lensSize / 2}px`,
            pointerEvents: 'none',
          }}
        >
          <div
            className={styles.imageSub}
            style={{
              width: `${lensSize}px`,
              height: `${lensSize}px`,
              backgroundImage: `url(${image})`,
              backgroundPosition: `${position.xPercent}% ${position.yPercent}%`,
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageMagnifier;
