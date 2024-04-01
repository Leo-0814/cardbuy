import { List } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import { useGetOrder } from "../../hooks/index.hooks";
import styles from "./style.module.scss";
import "./style.scss";

const OrderList = () => {
  const navigate = useNavigate();
  const orderData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const cardImg = [
    "https://img.cardbuy.com.tw/pokemon/51.jpg",
    "https://img.cardbuy.com.tw/pokemon/39.jpg",
    "https://img.cardbuy.com.tw/pokemon/1.jpg",
  ];
  const { data } = useGetOrder();
  // console.log(data);
  return (
    <div className="order-list">
      <List>
        {orderData.map((item, index) => {
          return (
            <List.Item
              onClick={() => navigate(`/order/${"123213349950"}`)}
              key={index}
            >
              <div className={styles.order}>
                <div className={styles.cardList}>
                  {cardImg?.map((img, index) => {
                    return (
                      <div className={styles.card} key={index}>
                        <img className={styles.cardImg} src={img} alt={img} />
                      </div>
                    );
                  })}
                </div>
                <div className={styles.data}>
                  <div className={styles.orderNumber}>#123213349950</div>
                  <div className={styles.buySell}>
                    <img
                      className={styles.buySellImg}
                      src={
                        orderData.type === 0
                          ? "/images/buy.png"
                          : "/images/sell.png"
                      }
                      alt={orderData.type === 0 ? "buy" : "sell"}
                    />
                  </div>
                  <div className={styles.cardQuota}>
                    <img
                      className={styles.quotaImg}
                      src={`/images/card_quota.png`}
                      alt="quotaImg"
                    />
                    <div className={styles.quotaValue}>7</div>
                  </div>
                </div>
              </div>
            </List.Item>
          );
        })}
      </List>
    </div>
  );
};

export default OrderList;
