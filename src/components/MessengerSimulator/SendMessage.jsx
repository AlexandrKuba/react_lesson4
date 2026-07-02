import { useState } from "react";
import styles from "./SendMessage.module.css";
function SendMessage({ addMessage }) {
  const [newMessage, setNewMessage] = useState("");
  function sendMessage() {
    if (newMessage.trim()) {
      setNewMessage("");
      addMessage({
        text: newMessage,
        like: 0,
        dislike: 0,
        id: Date.now(),
      });
    }
  }
  return (
    <div className={styles.container}>
      <input
        type="text"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
      />
      <button className={styles.button} onClick={sendMessage}></button>
    </div>
  );
}

export default SendMessage;
