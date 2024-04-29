import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Dialog } from "antd-mobile";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../../../context/LoginContext";
import styles from "./style.module.scss";

const CardSelectArea = ({
  cardSelect,
  setCardSelect,
  handleRemoveCard,
  setOpenOrderDrawer,
}) => {
  const [showSelectCard, setShowSelectCard] = useState(false);
  const { isLogin } = useLogin();
  const navigate = useNavigate();
  const handleClickCart = (e) => {
    e.stopPropagation();
    if (!isLogin) {
      Dialog.show({
        title: "提示",
        content: "您尚未登入",
        closeOnAction: true,
        closeOnMaskClick: true,
        actions: [
          [
            {
              key: "cancel",
              text: "稍後",
            },
            {
              key: "delete",
              text: "登入",
              bold: true,
              onClick: () => {
                navigate("/login");
              },
            },
          ],
        ],
      });
      return;
    }
    if (cardSelect.length <= 0) {
      Dialog.alert({
        title: "提示",
        content: "組合內無項目",
        closeOnMaskClick: true,
      });
      return;
    }
    setOpenOrderDrawer(true);
  };
  return (
    <>
      <div
        className={`${styles.container} ${
          showSelectCard && styles.showSelectCard
        }`}
        onClick={(e) => {
          if (!showSelectCard) setShowSelectCard(true);
        }}
      >
        <div className={styles.header}>
          <div className={styles.leftContainer}>
            <div
              className={styles.toggleBtn}
              style={{
                backgroundColor: showSelectCard
                  ? "var(--cardSelectToggle-active)"
                  : "var(--cardSelectToggle)",
              }}
              onClick={(e) => setShowSelectCard(!showSelectCard)}
            >
              {showSelectCard ? (
                <MinusOutlined
                  style={{ color: "var(--white)", fontSize: "18px" }}
                />
              ) : (
                <PlusOutlined
                  style={{ color: "var(--white)", fontSize: "18px" }}
                />
              )}
            </div>
            <div className={styles.title}>選取組合({cardSelect.length})</div>
          </div>
          <div className={styles.rightContainer}>
            <Button
              color="primary"
              fill="none"
              size="small"
              disabled={cardSelect.length <= 0}
              onClick={(e) => {
                e.stopPropagation();
                Dialog.show({
                  title: "確認清空選取組合？",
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
                          setCardSelect([]);
                        },
                      },
                    ],
                  ],
                });
              }}
            >
              清空
            </Button>
            <img
              className={styles.cartImg}
              src={`/images/cart.png`}
              alt="cart"
              onClick={(e) => handleClickCart(e)}
            />
          </div>
        </div>
        <div className={styles.cardArea}>
          <div className={styles.cardList}>
            {cardSelect?.map((card) => {
              return (
                <div
                  className={`${styles.card} ${
                    showSelectCard && styles.showSelectCard
                  }`}
                  key={card.card_id}
                  onClick={() => {
                    if (showSelectCard) handleRemoveCard(card.card_id);
                  }}
                >
                  <img
                    className={styles.cardImg}
                    src={card.image}
                    alt={card.card_name}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default CardSelectArea;
