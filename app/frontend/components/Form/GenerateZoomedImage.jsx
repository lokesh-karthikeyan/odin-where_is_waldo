import React from 'react';

async function GenerateZoomedImage(data) {
  return new Promise((resolve, reject) => {
    if (!data?.image) return resolve(null);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = data.image;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      const lensSize = 100;
      const zoomLevel = 1;

      canvas.width = lensSize;
      canvas.height = lensSize;

      const centerX = data.x * img.width;
      const centerY = data.y * img.height;

      const sourceWidth = lensSize / zoomLevel;
      const sourceHeight = lensSize / zoomLevel;

      const sourceX = centerX - sourceWidth / 2;
      const sourceY = centerY - sourceHeight / 2;

      ctx.drawImage(
        img,
        sourceX, sourceY, sourceWidth, sourceHeight,
        0, 0, lensSize, lensSize
      );

      const dataURL = canvas.toDataURL('image/png');
      resolve(dataURL);
    };

    img.onerror = (err) => {
      console.error('Image load error:', err);
      reject(err);
    };
  });
}

export default GenerateZoomedImage;
