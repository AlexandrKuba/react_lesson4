import styles from "./GameGuessNumber.module.css";
//Задача. Гра “Вгадай число”. Правила гри:
//1) комп”ютер генерує трицифрове число;
//2) кожен гравець по черзі задає цифру, якої ще не було (відсліковуємо, щоб цифри не повторювалися гравцями — не дозволяємо повторно ввести (блокуємо кнопку “Зробити хід”)).
//3) якщо цифру вгадано, вона відображаться у полі гри “Число”;
//4) програє той, хто вгадав останню цифру.
//5) якщо вгадано цифру - ход не переходить іншому гравцю (додаткова умова від мене)
import { useEffect, useState } from "react";
import GeneratedNumber from "./GeneratedNumber.jsx";
import Player1 from "./Player1.jsx";
import Player2 from "./Player2.jsx";

function GameGuessNumber() {
  const [gameNumbers, setGameNumbers] = useState([]);
  const [wasNumber, setWasNumber] = useState([]);
  const [playerGo, setPlayerGo] = useState(false);
  const [haveWinner, setHaveWinner] = useState(false);
  const [player1Numbers, setPlayer1Numbers] = useState([]);
  const [player2Numbers, setPlayer2Numbers] = useState([]);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (gameNumbers.every((el) => el.isGuess === true)) setHaveWinner(true);
  }, [gameNumbers]);
  const guessNewNum = (guessNum) => {
    if (guessNum.toString().length > 1) {
      setMsg("Введіть лише одне число");
      return;
    } else setMsg("");
    setWasNumber((prev) => [...prev, guessNum]);
    !playerGo
      ? setPlayer1Numbers((prev) => [
          ...prev,
          { num: guessNum, isCorrect: false },
        ])
      : setPlayer2Numbers((prev) => [
          ...prev,
          { num: guessNum, isCorrect: false },
        ]);
    if (gameNumbers.some((el) => el.num === guessNum)) {
      !playerGo
        ? setPlayer1Numbers((prev) =>
            prev.map((el) =>
              el.num === guessNum ? { ...el, isCorrect: true } : el,
            ),
          )
        : setPlayer2Numbers((prev) =>
            prev.map((el) =>
              el.num === guessNum ? { ...el, isCorrect: true } : el,
            ),
          );
      setGameNumbers((prev) =>
        prev.map((el) => (el.num === guessNum ? { ...el, isGuess: true } : el)),
      );
    } else setPlayerGo(playerGo ? false : true);
  };
  const checkRepeat = (guessNum) => wasNumber.includes(guessNum);
  function getNumber() {
    return Math.floor(Math.random() * 10);
  }
  function getAllNumbers() {
    const arrOfNum = [];
    for (let i = 0; i < 3; ) {
      const newNumber = getNumber();
      if (arrOfNum.some((el) => el.num === newNumber)) continue;
      else {
        arrOfNum.push({ num: newNumber, isGuess: false });
        i++;
      }
    }
    setGameNumbers(arrOfNum);
  }
  if (!gameNumbers.length) getAllNumbers();
  return (
    <div className={styles.container}>
      <p style={{ color: "blue", gridColumn: "span 2" }}>Задача 2</p>
      <GeneratedNumber gameNumbers={gameNumbers} />
      <Player1
        guessNum={guessNewNum}
        playerGo={playerGo}
        checkRepeat={checkRepeat}
        haveWinner={haveWinner}
        myNumbers={player1Numbers}
      />
      <Player2
        guessNum={guessNewNum}
        playerGo={playerGo}
        checkRepeat={checkRepeat}
        haveWinner={haveWinner}
        myNumbers={player2Numbers}
      />
      {msg && <div className={styles.msg}>{msg}</div>}
    </div>
  );
}

export default GameGuessNumber;
