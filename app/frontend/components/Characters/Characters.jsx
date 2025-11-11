import React from 'react';
import styles from './Characters.module.css';

const Characters = ({ characters }) => {
  return (
    <div className={styles.characterRowContainer}>
      {Object.entries(characters).map(([name, { status, image }]) => (
        <div key={name} className={`${styles.characterContainer} ${name}`} data-character={name}>
          <img src={image} alt={name} className={`${styles.image} ${name}`} />
          <span className={styles.characterLabel}>{name}</span>
          <span className={`${styles.characterStatus} ${name}`} data-character={name} data-status={status}></span>
        </div>
      ))}
    </div>
  );
};

export default Characters;
