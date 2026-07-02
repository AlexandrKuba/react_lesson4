import styles from "./MessageItem.module.css";
function MessageItem({ message, addLike, addDisLike }) {
  return (
    <div className={styles.container}>
      <p className={styles.text}>{message.text}</p>
      <div className={styles.likesBody}>
        <div>
          {message.like}
          <img
            onClick={() => addLike(message)}
            src="https://cdn-icons-png.flaticon.com/512/10086/10086627.png"
            alt="like"
          />
        </div>
        <div>
          <img
            onClick={() => addDisLike(message)}
            src="https://pngicon.ru/file/uploads/dizlajk.png"
            alt="dislike"
          />
          {message.dislike}
        </div>
      </div>
    </div>
  );
}

export default MessageItem;
