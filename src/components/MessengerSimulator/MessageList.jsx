import MessageItem from "./MessageItem.jsx";
import styles from "./MessageList.module.css";
function MessageList({ messageList, addLike, addDisLike }) {
  return (
    <div className={styles.container}>
      {messageList.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          addLike={addLike}
          addDisLike={addDisLike}
        />
      ))}
    </div>
  );
}

export default MessageList;
