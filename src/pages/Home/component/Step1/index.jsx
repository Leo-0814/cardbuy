import styles from "./style.module.scss";

const Step1 = ({ items, fieldsValue }) => {
  const findValue = (title, id) => {
    const targetName = title + "_" + id;
    return fieldsValue[targetName];
  };
  return (
    <div className={styles.formContainer}>
      <div className={styles.describeContainer}>
        <img
          className={styles.buySellImg}
          src={fieldsValue.type === 0 ? "/images/buy.png" : "/images/sell.png"}
          alt={fieldsValue.type === 0 ? "buy" : "sell"}
        />
        <div className={styles.describeText}>
          {fieldsValue.describe || "暫無附加說明"}
        </div>
      </div>
      <div className={styles.itemContainer}>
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
                        {findValue("quota", item.id)}
                      </span>
                    </div>
                    <div className={styles.dataTitle}>
                      金額
                      <span className={styles.dataValue}>
                        {findValue("price", item.id) *
                          findValue("quota", item.id)}
                      </span>
                    </div>
                    <div className={styles.dataDescribe}>
                      <div className={styles.describeTitle}>備註</div>
                      <div
                        className={`${styles.describeValue} ${styles.orange}`}
                      >
                        {findValue("describe", item.id) || "-"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Step1;
