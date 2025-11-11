import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Leaderboard.module.css';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/v1/users.json');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className={styles.fullContainer}>
      <h2>Leaderboard</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.homeBtnContainer}>
        <button
          className={styles.homeBtn}
          onClick={() => navigate('/')}
        >
          Home
        </button>
      </div>
    </div>
  );
};

export default Leaderboard;
