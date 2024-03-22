import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { useState } from "react";
import OrderDrawer from "../OrderDrawer";
import styles from "./style.module.scss";

const CardSelectArea = ({ cardSelect, handleRemoveCard, galleriesItems }) => {
  const [openOrderDrawer, setOpenOrderDrawer] = useState(false);
  const [showSelectCard, setShowSelectCard] = useState(false);
  return (
    <>
      <div
        className={`${styles.container} ${
          showSelectCard && styles.showSelectCard
        }`}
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
              onClick={() => setShowSelectCard(!showSelectCard)}
            >
              {showSelectCard ? (
                <MinusOutlined style={{ color: "var(--white)" }} />
              ) : (
                <PlusOutlined style={{ color: "var(--white)" }} />
              )}
            </div>
            <div className={styles.title}>選取組合({cardSelect.length})</div>
          </div>
          <img
            className={styles.rightContainer}
            src={`/images/cart.png`}
            alt="cart"
            onClick={() => {
              if (cardSelect.length > 0) setOpenOrderDrawer(true);
            }}
          />
        </div>
        <div
          className={styles.cardArea}
          onClick={() => {
            if (!showSelectCard) setShowSelectCard(true);
          }}
        >
          <div className={styles.cardList}>
            {cardSelect?.map((card) => {
              return (
                <div
                  className={`${styles.card} ${
                    showSelectCard && styles.showSelectCard
                  }`}
                  key={card.id}
                  onClick={() => {
                    if (showSelectCard) handleRemoveCard(card.id);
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
      <OrderDrawer
        openOrderDrawer={openOrderDrawer}
        setOpenOrderDrawer={setOpenOrderDrawer}
        items={cardSelect}
        galleriesItems={galleriesItems}
      />
    </>
  );
};

export default CardSelectArea;
