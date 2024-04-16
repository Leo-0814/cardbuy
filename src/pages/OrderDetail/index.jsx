import { Divider } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CardDetail, Header, OrderDrawer } from "../../component";
import { useGetCardSeries } from "../../hooks/cardSeries/cardSeries.hooks";
import { useGetOrder } from "../OrderDetail/hooks/index.hooks";
import ActionArea from "./component/ActionArea";
import styles from "./style.module.scss";
import "./style.scss";

const OrderDetail = () => {
  const [items, setItems] = useState([]);
  const [copyItems, setCopyItems] = useState([]);
  const [openOrderDrawer, setOpenOrderDrawer] = useState(false);
  const navigate = useNavigate();
  const orderId = window.location.pathname.split("/")[2];
  const { data: orderData, isSuccess } = useGetOrder({ orderId });
  const { data: galleriesItems } = useGetCardSeries();
  const node = document.getElementById("node");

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
    if (isSuccess) {
      const content = orderData.content;
      let _items = [];
      content.ptcg_pack_detail.map((item) =>
        _items.push({
          ...item.ptcg_card,
          quota: item.quota,
          amount: item.amount,
          comment: item.comment,
        })
      );
      setItems(_items);
    }
  }, [isSuccess, orderData, navigate]);
  return (
    <div className={styles.orderDetail}>
      <Header
        title={`#${orderId}`}
        extra={true}
        toPage={"/order"}
        orderId={orderId}
        orderData={orderData?.content}
        setOpenOrderDrawer={setOpenOrderDrawer}
        items={items}
        setCopyItems={setCopyItems}
      />
      <Divider style={{ margin: 0 }} />
      <div className={styles.cardDetailContainer} id="node">
        <CardDetail
          orderData={orderData?.content}
          showTotalArea={true}
          items={items}
          findValue={findValue}
        />
      </div>
      <ActionArea node={node} orderId={orderId} />
      <OrderDrawer
        openOrderDrawer={openOrderDrawer}
        setOpenOrderDrawer={setOpenOrderDrawer}
        items={copyItems}
        setItems={setCopyItems}
        galleriesItems={galleriesItems}
        orderData={orderData}
      />
    </div>
  );
};

export default OrderDetail;
