import React, { useState } from 'react';
import styles from './Winter.module.css';
import ImageMagnifier from '../ImageMagnifier/ImageMagnifier';
import snowImage from '../../images/winter.jpg';
import Form from '../Form/Form';
import waldoImage from '../../images/waldo.webp';
import wendaImage from '../../images/wenda.webp';
import whitebeardImage from '../../images/whitebeard.webp';
import odlawImage from '../../images/odlaw.jpg';
import Characters from '../Characters/Characters';
import Timer from '../Timer/Timer';
import UserForm from '../UserForm/UserForm';

const Winter = () => {
  const imageTag = 'snowy';
  const imageName = 'Skiing on a Snowy day';

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(null);
  const [characters, setCharacters] = useState({
    Waldo: { status: 'unfound', image: waldoImage },
    Wenda: { status: 'unfound', image: wendaImage },
    Whitebeard: { status: 'unfound', image: whitebeardImage },
    Odlaw: { status: 'unfound', image: odlawImage },
  });
  const [message, setMessage] = useState({ message: '', color: '' });
  const [gameOver, setGameOver] = useState(false);
  const [createUser, setCreateUser] = useState(false);
  const [finalTime, setFinalTime] = useState("00:00:00");

  const handleImageClick = (coords) => {
    setFormData({
      ...coords,
      tag: imageTag,
      image: snowImage,
    });
    setShowForm(true);
  };

  const handleFlashMessage = (msg, color) => {
    setMessage({ message: msg, color });

    setTimeout(() => {
      setMessage({ message: '', color: '' });
    }, 2000);
  };

  const handleGameOver = (latestTime) => {
    setGameOver(true);
    setFinalTime(latestTime);
    setCreateUser(true);
  };

  return (
    <div id="winter">
      <div className={styles.fullSizeContainer}>
        {message.message && (
          <p
            className={styles.flashMessage}
            style={{ background: message.color }}
          >
            {message.message}
          </p>
        )}
        <Characters characters={characters} />
        <Timer gameOver={gameOver} onStop={setFinalTime} />
        <ImageMagnifier
          imageName={imageName}
          image={snowImage}
          onImageClick={handleImageClick}
        />
      </div>
      {showForm && (
        <Form
          data={formData}
          onClose={() => setShowForm(false)}
          characters={characters}
          handleStatusChange={setCharacters}
          handleFlashMessage={handleFlashMessage}
          handleGameOver={handleGameOver}
        />
      )}
      {createUser && (
        <UserForm finalTime={finalTime} />
      )}
    </div>
  );
};

export default Winter;
