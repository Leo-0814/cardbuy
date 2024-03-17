import order from "../../images/order.png";
import personal from "../../images/personal.png";
import store from "../../images/store.png";
import styles from "./style.module.scss";

const TabBar = () => {
  const btnEnum = {
    store: {
      img: store,
      name: "商店",
    },
    order: {
      img: order,
      name: "訂單",
    },
    personal: {
      img: personal,
      name: "我的",
    },
  };
  return (
    <div className={styles.tabBar}>
      {Object.entries(btnEnum).map((btn) => {
        return (
          <div className={styles.tabBar__btn}>
            <img
              className={styles.tabBar__btn__img}
              src={btn[1].img}
              alt={`${btn[0]}`}
            />
            <div className={styles.tabBar__btn__name}>{`${btn[1].name}`}</div>
          </div>
        );
      })}
    </div>
  );
};

export default TabBar;
