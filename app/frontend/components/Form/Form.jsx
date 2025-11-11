import React, { useEffect, useState } from 'react';
import styles from './Form.module.css';
import GenerateZoomedImage from './GenerateZoomedImage';

const Form = ({
  data,
  onClose,
  characters,
  handleStatusChange,
  handleFlashMessage,
  handleGameOver
}) => {
  const [zoomedImageURL, setZoomedImageURL] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState('');

  useEffect(() => {
    GenerateZoomedImage(data)
      .then((url) => {
        if (url) setZoomedImageURL(url);
      })
      .catch(console.error);
  }, [data]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedCharacter) return;

    const submission = {
      character: selectedCharacter,
      x: data.x,
      y: data.y,
      imageTag: data.tag,
    };

    try {
      const response = await fetch('/api/v1/characters/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });

      const result = await response.json();
      const isCorrect = result?.correct === true;

      handleStatusChange((prev) => {
        const updated = {
          ...prev,
          [selectedCharacter]: {
            ...prev[selectedCharacter],
            status: isCorrect ? 'found' : 'incorrect',
          },
        };

        const allFound = Object.values(updated).every(
          (char) => char.status === 'found'
        );
        if (allFound) {
          handleGameOver();
        }

        return updated;
      });

      if (!isCorrect) {
        handleFlashMessage(`Incorrect location for ${selectedCharacter}`, 'red');
        setTimeout(() => {
          handleStatusChange((prev) => ({
            ...prev,
            [selectedCharacter]: {
              ...prev[selectedCharacter],
              status: 'unfound',
            },
          }));
          handleFlashMessage('', '');
        }, 2000);
      } else {
        handleFlashMessage(`Correct! You found ${selectedCharacter}`, 'green');
      }
    } catch (error) {
      console.error('Server error:', error);
      handleFlashMessage('Server error. Please try again.', 'red');
    }

    console.log('Form submitted:', submission);
    onClose();
  }

  return (
    <form onSubmit={handleSubmit}>
      <dialog open>
        <article>
          <h3 className={styles.header}>Which character did you find?</h3>

          {zoomedImageURL && (
            <div className={styles.formContainer}>
              <div className={styles.imageContainer}>
                <img
                  src={zoomedImageURL}
                  className={styles.zoomedImage}
                  alt="Zoomed view"
                />
              </div>
              <div>
                <div className={styles.formGroup}>
                  <fieldset>
                    {Object.entries(characters)
                      .filter(([_, data]) => data.status !== 'found')
                      .map(([name]) => (
                        <div key={name} className={styles.inputGroup}>
                          <input
                            type="radio"
                            id={name.toLowerCase()}
                            name="character"
                            value={name}
                            checked={selectedCharacter === name}
                            onChange={(e) => setSelectedCharacter(e.target.value)}
                          />
                          <label htmlFor={name.toLowerCase()}>{name}</label>
                        </div>
                      ))}
                  </fieldset>
                </div>
              </div>
            </div>
          )}

          <footer className={styles.footer}>
            <button type="button" className="secondary" onClick={onClose}>Cancel</button>
            <button type="submit" disabled={!selectedCharacter} className={styles.submitBtn}>Submit</button>
          </footer>
        </article>
      </dialog>
    </form>
  );
};

export default Form;
