import { Divider } from "antd";
import { CardDetail, Header } from "../../component";
import styles from "./style.module.scss";
import "./style.scss";

const OrderDetail = () => {
  const items = [
    {
      card_name: "鴨嘴火獸",
      card_type: "1",
      energy_type: "fire",
      galleries_id: "SVEL",
      game_mark: "G",
      card_id: 1,
      image: "https://img.cardbuy.com.tw/pokemon/1.jpg",
    },
    {
      card_name: "鴨嘴火獸",
      card_type: "1",
      energy_type: "fire",
      galleries_id: "SVEL",
      game_mark: "G",
      card_id: 1,
      image: "https://img.cardbuy.com.tw/pokemon/1.jpg",
    },
    {
      card_name: "鴨嘴火獸",
      card_type: "1",
      energy_type: "fire",
      galleries_id: "SVEL",
      game_mark: "G",
      card_id: 1,
      image: "https://img.cardbuy.com.tw/pokemon/1.jpg",
    },
    4,
    5,
    6,
    7,
    8,
  ];
  return (
    <div className={styles.orderDetail}>
      <Header title="123213349950" extra={true} />
      <Divider style={{ margin: 0 }} />
      <div className={styles.cardDetailContainer}>
        <CardDetail
          type={"buy"}
          describe={
            "本人新人，只收以下卡片，只要全新，不走蝦皮，直接來我家面交，我有錢"
          }
          items={items}
          showTotalQuota={true}
        />
      </div>
    </div>
  );
};

export default OrderDetail;
