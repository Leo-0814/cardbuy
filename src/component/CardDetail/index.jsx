import styles from "./style.module.scss";

const CardDetail = ({
  type,
  describe,
  totalAmount,
  items,
  findValue = () => {},
  showTotalQuota,
}) => {
  return (
    <>
      <div className={styles.describe}>
        <img
          className={styles.buySellImg}
          src={type === "buy" ? "/images/buy.png" : "/images/sell.png"}
          alt={type === "buy" ? "buy" : "sell"}
        />
        <div className={styles.describeText}>{describe || "無附加說明"}</div>
      </div>
      <div className={styles.cardContainer}>
        {showTotalQuota && (
          <div className={styles.totalQuota}>
            <div className={styles.totalQuotaTitle}>總金額</div>
            <div className={styles.totalQuotaValue}>{totalAmount}</div>
          </div>
        )}
        <div className={styles.cardDetail}>
          {items &&
            items.map((item, index) => {
              return (
                <div className={styles.item} key={index}>
                  <div className={styles.leftContainer}>
                    <img
                      className={styles.image}
                      src={item.image}
                      alt={item.card_name}
                    />
                    <div className={styles.data}>
                      <div className={styles.dataTitle}>
                        數量
                        <span className={styles.dataValue}>
                          {findValue("quota", item)}
                        </span>
                      </div>
                      <div className={styles.dataTitle}>
                        金額
                        <span className={styles.dataValue}>
                          {findValue("price", item) * findValue("quota", item)}
                        </span>
                      </div>
                      <div className={styles.dataDescribe}>
                        <div className={styles.describeTitle}>備註</div>
                        <div
                          className={`${styles.describeValue} ${styles.orange}`}
                        >
                          {findValue("comment", item) || "-"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
};

export default CardDetail;
