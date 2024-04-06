import { LeftOutlined, MoreOutlined } from "@ant-design/icons";
import { Popover } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import { queryClient } from "../..";
import styles from "./style.module.scss";
import "./style.scss";

const Header = ({ toPage = -1, title, extra }) => {
  const navigate = useNavigate();
  const actions = [
    { key: "edit", text: "編輯", onClick: () => {} },
    {
      key: "remove",
      text: <span style={{ color: "var(--danger6)" }}>移除訂單</span>,
    },
  ];
  return (
    <div className={`${styles.header} header`}>
      <div className={styles.leftContainer}>
        <LeftOutlined
          style={{ fontSize: "16px" }}
          onClick={() => {
            queryClient.clear();
            navigate(toPage);
          }}
        />
      </div>
      <div className={styles.centerContainer}>
        <div className={styles.title}>{title}</div>
      </div>
      <div className={styles.rightContainer}>
        <Popover.Menu
          actions={actions.map((action) => ({
            ...action,
            icon: null,
          }))}
          placement="bottom-end"
          trigger="click"
          mode="dark"
        >
          {extra ? <MoreOutlined style={{ fontSize: "16px" }} /> : <></>}
        </Popover.Menu>
      </div>
    </div>
  );
};

export default Header;
