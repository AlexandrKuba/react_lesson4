import { useEffect, useState } from "react";
import styles from "./GeneratedNumber.module.css";
function GeneratedNumber({ gameNumbers }) {
  return (
    <div className={styles.container}>
      Число:{" "}
      {gameNumbers.map((el) => (
        <p key={el.num} className={styles.number}>
          {el.isGuess ? el.num : ""}
        </p>
      ))}
    </div>
  );
}

export default GeneratedNumber;
