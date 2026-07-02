import { useState } from "react";
import MessageList from "./MessageList.jsx";
import styles from "./MessengerSimulator.module.css";
import SendMessage from "./SendMessage.jsx";
//Створити імітатор мессенджера. Є можлиість додавати/відображати повідомлення і ставити лайки (додайте стилі на свій розсуд).

function MessengerSimulator() {
  const [messages, setMessages] = useState([]);
  const addNewMessage = (newMessage) =>
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  const addNewLike = (message) =>
    setMessages((prevMessages) =>
      prevMessages.map((el) =>
        el.id === message.id ? { ...el, like: el.like + 1 } : el,
      ),
    );
  const addNewDislike = (message) =>
    setMessages((prevMessages) =>
      prevMessages.map((el) =>
        el.id === message.id ? { ...el, dislike: el.dislike + 1 } : el,
      ),
    );
  return (
    <div>
      <p style={{ color: "blue" }}>Задача 1</p>
      <div className={styles.container}>
        <MessageList
          messageList={messages}
          addLike={addNewLike}
          addDisLike={addNewDislike}
        />
        <SendMessage addMessage={addNewMessage} />
      </div>
    </div>
  );
}

export default MessengerSimulator;
