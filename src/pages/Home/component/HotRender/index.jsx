import { Divider } from "antd";
import styles from "./style.module.scss";

const HotRender = ({
  items,
  setSearchValue = () => {},
  setLocalSearchValue = () => {},
  openHotRender,
  setOpenHotRender = () => {},
}) => {
  const handleClick = (item) => {
    setSearchValue((prev) => {
      return {
        ...prev,
        card_name: item.value,
      };
    });
    setLocalSearchValue((prev) => {
      return {
        ...prev,
        card_name: item.value,
      };
    });
    setOpenHotRender(false);
  };
  return (
    <>
      {items &&
        items.map((item, index) => {
          return (
            <>
              <div className={styles.container} key={index}>
                <div
                  className={styles.container__left}
                  onClick={() => handleClick(item)}
                >
                  {item.displayName}
                </div>
              </div>
              <Divider style={{ margin: 0, color: "var(--line1)" }} />
            </>
          );
        })}
    </>
  );
};

export default HotRender;
