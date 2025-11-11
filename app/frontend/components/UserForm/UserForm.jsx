import React, { useState } from 'react';
import styles from './UserForm.module.css';
import { useNavigate } from 'react-router-dom';

const UserForm = ({ finalTime }) => {
  const [name, setName] = useState(""); // always controlled
  const safeFinalTime = finalTime || "00:00:00"; // ensure string
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submission = {
      user: {
        name,
        duration: safeFinalTime,
      },
    };

    try {
      const response = await fetch("/api/v1/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      const result = await response.json();
      console.log("User submitted:", result);

      if (result.status === "success") {
        navigate("/leaderboard");
      } else {
        alert("Error saving user: " + (result.errors?.join(", ") || "Unknown error"));
      }
    } catch (error) {
      console.error("Server error:", error);
      alert("Server error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <dialog open>
        <article>
          <h3 className={styles.header}>Game Over! Save Your Score</h3>

          <div className={styles.formContainer}>
            <div className={styles.formGroup}>
              <label htmlFor="username">Name</label>
              <input
                id="username"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="duration">Duration</label>
              <input
                id="duration"
                type="text"
                value={safeFinalTime}
                readOnly
              />
            </div>
          </div>

          <footer className={styles.footer}>
            <button type="submit" className={styles.submitBtn}>
              Save
            </button>
          </footer>
        </article>
      </dialog>
    </form>
  );
};

export default UserForm;
