import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Checkbox, Divider, Drawer } from "antd";
import styles from "./style.module.scss";
import "./style.scss";

const BasicDrawer = ({
  open,
  setOpen = () => {},
  title,
  placement = "right",
  width = "100%",
  className = "",
  closeIcon = true,
  onClose,
  extra,
  items,
  setItems = () => {},
  rightContainer,
  onCheck,
  searchValue = {},
  setSearchValue = () => {},
  setLocalSearchValue = () => {},
  showContent = false,
  setTitle = () => {},
  getContainer,
}) => {
  const handleClick = (item) => {
    if (item.name !== "hot") return;
    console.log(item);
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
    setOpen(false);
  };
  const isChecked = (item) => {
    switch (item.name) {
      case "type":
        return searchValue.card_type.includes(item.value);
      case "energy":
        return searchValue.energy_type.includes(item.value);
      case "galleries":
        return searchValue.galleries_id.includes(item.value);
      case "gameMark":
        return searchValue.game_mark.includes(item.value);
      default:
        return false;
    }
  };
  const contentSet = (item) => {
    const findContent = (searchName) => {
      let result = [];
      searchValue[searchName].map((value) => {
        const targetIndex = item.enum.findIndex(
          (_item) => _item.value === value
        );
        result.push(
          typeof item.enum[targetIndex].displayName === "string"
            ? item.enum[targetIndex].displayName
            : item.enum[targetIndex].show_name
        );
        return null;
      });
      return result.join(",");
    };
    switch (item.name) {
      case "type":
        return findContent("card_type");
      case "energy":
        return findContent("energy_type");
      case "galleries":
        return findContent("galleries_id");
      case "gameMark":
        return findContent("game_mark");
      default:
        return false;
    }
  };
  const rightContainerSet = (item) => {
    switch (rightContainer) {
      case "arrow":
        return (
          <RightOutlined
            style={{ color: "var(--text2)", fontSize: "14px" }}
            onClick={() => {
              setOpen(true);
              setItems(item.enum);
              setTitle(item.displayName);
            }}
          />
        );
      case "checkbox":
        return (
          <Checkbox
            checked={isChecked(item)}
            onChange={(e) => onCheck(e.target.checked, item)}
          />
        );
      default:
        return null;
    }
  };
  return (
    <Drawer
      className={`basic-drawer ${className}`}
      title={title}
      placement={placement}
      width={width}
      onClose={onClose}
      open={open}
      extra={extra}
      closeIcon={
        closeIcon ? (
          <LeftOutlined style={{ color: "var(--text5)", fontSize: "14px" }} />
        ) : (
          ""
        )
      }
      getContainer={getContainer}
      maskClosable={true}
    >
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
                <div className={styles.container__right}>
                  {showContent && (
                    <div className={styles.container__right__text}>
                      {contentSet(item)}
                    </div>
                  )}
                  {rightContainerSet(item)}
                </div>
              </div>
              <Divider style={{ margin: 0, color: "var(--line1)" }} />
            </>
          );
        })}
    </Drawer>
  );
};

export default BasicDrawer;
