import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import cart from "../../../../images/cart.png";
import styles from "./style.module.scss";

const CardSelectArea = ({
  cardSelect,
  handleRemoveCard,
  showSelectCard,
  setShowSelectCard,
}) => {
  return (
    <div
      className={`${styles.container} ${
        showSelectCard && styles.showSelectCard
      }`}
    >
      <div className={styles.container__header}>
        <div className={styles.container__header__left}>
          <div
            className={styles.header__left__toggle}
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
          <div className={styles.header__left__title}>
            選取組合({cardSelect.length})
          </div>
        </div>
        <img
          className={styles.container__header__right}
          src={cart}
          alt="cart"
        />
      </div>
      <div
        className={styles.container__cardArea}
        onClick={() => {
          if (!showSelectCard) setShowSelectCard(true);
        }}
      >
        <div className={styles.container__cardArea__list}>
          {cardSelect?.map((card) => {
            return (
              <div
                className={`${styles.list__card__container} ${
                  showSelectCard && styles.showSelectCard
                }`}
                key={card.id}
                onClick={() => {
                  if (showSelectCard) handleRemoveCard(card.id);
                }}
              >
                <img
                  className={styles.card__container__img}
                  src={card.image}
                  alt={card.card_name}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CardSelectArea;
