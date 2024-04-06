import { Divider } from "antd";
import { useEffect, useRef, useState } from "react";
import { createFileName, useScreenshot } from "use-react-screenshot";
import { CardDetail, Header } from "../../component";
import { useGetOrder } from "../Order/hooks/index.hooks";
import ActionArea from "./component/ActionArea";
import styles from "./style.module.scss";
import "./style.scss";

const OrderDetail = () => {
  const [items, setItems] = useState([]);
  const orderId = window.location.pathname.split("/")[2];
  const { data } = useGetOrder({ orderId });

  const ref = useRef(null);
  const [image, takeScreenshot] = useScreenshot();
  const download = (image, { name = "photo", extension = "png" } = {}) => {
    const a = document.createElement("a");
    a.href = image;
    a.download = createFileName(extension, name);
    a.click();
  };
  const getImage = () => takeScreenshot(ref.current).then(download);

  const findValue = (title, item) => {
    switch (title) {
      case "quota":
        return item.quota;
      case "price":
        return item.amount;
      case "comment":
        return item.comment;
      default:
        return "";
    }
  };

  useEffect(() => {
    if (data) {
      let _items = [];
      data.ptcg_pack_detail.map((item) =>
        _items.push({
          card_id: item.card_id,
          image: item.ptcg_card.image,
          card_name: item.ptcg_card.card_name,
          quota: item.quota,
          amount: item.amount,
          comment: item.comment,
        })
      );
      setItems(_items);
    }
  }, [data]);
  return (
    <div className={styles.orderDetail} ref={ref}>
      <Header title={orderId} extra={true} toPage={"/order"} />
      <Divider style={{ margin: 0 }} />
      {/* <img style={{ width: "200px" }} src={image} alt={"ScreenShot"} /> */}
      <div className={styles.cardDetailContainer}>
        <CardDetail
          type={data?.type || "buy"}
          describe={data?.pack_comment}
          totalAmount={data?.pack_amount}
          showTotalQuota={true}
          items={items}
          findValue={findValue}
        />
      </div>
      <ActionArea getImage={getImage} />
    </div>
  );
};

export default OrderDetail;
