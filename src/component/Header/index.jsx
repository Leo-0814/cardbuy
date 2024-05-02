import {
  CopyOutlined,
  DeleteOutlined,
  LeftOutlined,
  MoreOutlined,
} from "@ant-design/icons";
import { message } from "antd";
import { Dialog, Popover } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import { queryClient } from "../..";
import { useLogin } from "../../context/LoginContext";
import { useDeleteOrder } from "../../pages/OrderDetail/hooks/index.hooks";
import { userData } from "../../plugins/localStorage";
import styles from "./style.module.scss";
import "./style.scss";

const Header = ({
  toPage = -1,
  title,
  extra,
  orderId,
  orderData,
  setOpenOrderDrawer,
  items,
  setCopyItems,
  drawer,
  setOpenOrderPhotoDrawer,
  isOpenDrawer,
}) => {
  const { isLogin } = useLogin();
  const navigate = useNavigate();
  const userId = userData().userId;
  const { mutate: deleteOrder } = useDeleteOrder();
  const actions =
    userId === orderData?.owner_user_id
      ? [
          {
            key: "copy",
            text: (
              <span>
                <CopyOutlined style={{ marginRight: "4px" }} />
                複製訂單
              </span>
            ),
            onClick: () => {
              setCopyItems(items);
              setOpenOrderDrawer(true);
            },
          },
          {
            key: "remove",
            text: (
              <span
                style={{ color: "var(--danger6)" }}
                onClick={() => {
                  Dialog.show({
                    title: "確認移除訂單？",
                    closeOnAction: true,
                    closeOnMaskClick: true,
                    actions: [
                      [
                        {
                          key: "cancel",
                          text: "取消",
                        },
                        {
                          key: "confirm",
                          text: "確認",
                          onClick: () => {
                            deleteOrder(
                              { orderId },
                              {
                                onSuccess: (data) => {
                                  message.success("刪除成功");
                                  setTimeout(() => {
                                    queryClient.clear();
                                    navigate("/order");
                                  }, [1000]);
                                },
                              }
                            );
                          },
                        },
                      ],
                    ],
                  });
                }}
              >
                <DeleteOutlined style={{ marginRight: "4px" }} />
                移除訂單
              </span>
            ),
          },
        ]
      : [
          {
            key: "copy",
            text: "複製訂單",
            onClick: () => {
              setOpenOrderDrawer(true);
            },
          },
        ];
  return (
    <div className={`${styles.header} header`}>
      <div className={styles.leftContainer}>
        {isLogin && (
          <LeftOutlined
            style={{ fontSize: "16px" }}
            onClick={() => {
              if (drawer) {
                if (isOpenDrawer) {
                  navigate(toPage);
                  return;
                } else {
                  setOpenOrderPhotoDrawer(false);
                  return;
                }
              }
              queryClient.clear();
              navigate(toPage);
            }}
          />
        )}
      </div>
      <div className={styles.centerContainer}>
        <div className={styles.title}>{title}</div>
      </div>
      <div className={styles.rightContainer}>
        {isLogin && (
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
        )}
      </div>
    </div>
  );
};

export default Header;
