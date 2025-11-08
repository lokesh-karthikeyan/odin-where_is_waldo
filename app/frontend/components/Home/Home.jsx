import React, { useState } from 'react';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [theme, setTheme] = useState('');
  const handleThemeChange = (mode) => {
    setTheme(mode);
    setClicked(true);
  }
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();

  const styleTheme = () => {
    if (theme === 'sunny') return styles.sunny;
    if (theme === 'winter') return styles.winter;
    return '';
  }

  const handlePlayNow = () => {
    if (theme === 'sunny') navigate('/sunny');
    else if (theme === 'winter') navigate('/winter');
  }

  return (
    <div id={theme}>
      <div className={`${styles.fullContainer} ${styleTheme()}`}>
        <div className={styles.centerContainer}>
          <section className={styles.container}>
            <h1>Where's Waldo?</h1>
            <div className={styles.btnContainer}>
              <button className="outline" onClick={() => handleThemeChange('sunny')}>Summer</button>
              <button className="outline" onClick={() => handleThemeChange('winter')}>Winter</button>
            </div>
            { clicked && <button className={styles.playNow} onClick={handlePlayNow}>Play now!</button> }
          </section>
        </div>
      </div>
    </div>
  )
}

export default Home
