import { copyText } from "../../../../plugins/copyText";
import styles from "./style.module.scss";

const ActionArea = ({ getImage = () => {} }) => {
  const ACTION_BUTTONS = [
    {
      image: "/images/facebook.png",
      name: "Facebook",
    },
    {
      image: "/images/line.png",
      name: "LINE",
    },
    {
      image: "/images/copy_link.png",
      name: "複製連結",
      onClick: () => {
        const path = window.location.href;
        copyText(path);
      },
    },
    {
      image: "/images/photo_catch.png",
      name: "擷取畫面",
      //TODO
      onClick: getImage,
    },
    {
      image: "/images/more.png",
      name: "更多",
    },
  ];
  return (
    <div className={styles.actionArea}>
      <div className={styles.container}>
        {ACTION_BUTTONS.map((item, index) => {
          return (
            <div
              key={index}
              className={styles.actionBtn}
              onClick={() => item.onClick()}
            >
              <img
                className={styles.actionBtnImg}
                src={item.image}
                alt={item.name}
              />
              <span className={styles.actionBtnName}>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActionArea;
