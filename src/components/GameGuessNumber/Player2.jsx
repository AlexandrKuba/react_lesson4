import { useState } from "react";
import styles from "./Player.module.css";
function Player1({ guessNum, playerGo, checkRepeat, haveWinner, myNumbers }) {
  const [myNum, setMyNum] = useState("");
  function addNum() {
    if (myNum !== "" && !isNaN(myNum) && !checkRepeat(myNum)) {
      guessNum(myNum);
      setMyNum("");
    }
  }
  return (
    <div className={styles.container}>
      {haveWinner && (
        <img
          className={styles.gameOver}
          src={
            playerGo
              ? "https://www.transparentpng.com/thumb/winner/ZLRxdI-winner-transparent-background-image.png"
              : "https://www.onlygfx.com/wp-content/uploads/2018/04/busted-stamp-3.png"
          }
        />
      )}
      <h2>Гравець 2</h2>
      <label>
        Цифра
        <input
          className={styles.number}
          disabled={haveWinner ? true : !playerGo}
          type="number"
          value={myNum}
          onChange={(e) => setMyNum(Number(e.target.value))}
        />
      </label>
      <button
        className={styles.button}
        disabled={haveWinner ? true : !playerGo}
        onClick={() => addNum()}
      >
        Зробити хід
      </button>
      <div className={styles.wasNums}>
        Названі цифри гравцем 2:{" "}
        {!!myNumbers.length &&
          myNumbers.map((el) => (
            <p
              key={el.num}
              style={
                el.isCorrect === true ? { color: "green" } : { color: "red" }
              }
            >
              {el.num}
            </p>
          ))}
      </div>
    </div>
  );
}

export default Player1;
