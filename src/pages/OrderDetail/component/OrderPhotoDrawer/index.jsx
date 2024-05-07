import { Drawer } from "antd";
import { DotLoading, Grid } from "antd-mobile";
import { Header } from "../../../../component";
import { TYPE } from "../../../../enumerations/type";
import { moneyFormat } from "../../../../plugins/common";
import ActionArea from "../ActionArea";
import styles from "./style.module.scss";
import "./style.scss";

const OrderPhotoDrawer = ({
  open,
  setOpenOrderPhotoDrawer,
  items = [],
  type,
  onClick,
  loading,
  setLoading,
  orderData,
  isOpenDrawer,
  setOpenOrderDrawer,
  setCopyItems,
  isLoading,
}) => {
  const orderId = window.location.pathname.split("/")[2];
  const renderMultiplePhoto = () => {
    let result = [];
    for (let i = 0; i < Math.ceil(items.length / 12); i++) {
      const _items = items.slice(i * 12, i * 12 + 12);
      while (_items.length < 12) {
        _items.push({ ..._items[_items.length - 1], disable: true });
      }
      result.push(
        <div className={styles.container} id="node" key={i}>
          <div
            className={styles.cardContainer}
            style={{ backgroundColor: TYPE[type]?.bgColor }}
          >
            <div
              className={styles.header}
              style={{ backgroundColor: TYPE[type]?.headerBgColor }}
            >
              <div className={styles.type}>{TYPE[type]?.text}</div>
            </div>
            <div className={styles.cardList}>
              <Grid columns={4} gap={[0, 2]}>
                {_items.map((item, index) => {
                  return (
                    <Grid.Item
                      key={index}
                      style={{ opacity: item.disable ? 0 : 1 }}
                    >
                      <div className={styles.card}>
                        <img
                          className={styles.image}
                          src={item.image}
                          alt={item.card_name}
                        />
                        <div className={styles.cardData}>
                          <div
                            className={styles.comment}
                            data-stroke={item.comment ? item.comment : "-"}
                          >
                            {item.comment ? item.comment : "-"}
                          </div>
                          <div
                            className={styles.amount}
                            data-stroke={moneyFormat(item.amount)}
                          >
                            {moneyFormat(item.amount)}
                          </div>
                          <div
                            className={styles.quota}
                            style={{ backgroundColor: TYPE[type]?.bgColor }}
                          >
                            <div className={styles.quotaValue}>
                              {item.quota}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Grid.Item>
                  );
                })}
              </Grid>
            </div>
          </div>
        </div>
      );
    }
    return result;
  };
  const renderPhoto = () => {
    return (
      <div className={styles.container} id="node">
        <div
          className={styles.borderContainer}
          style={{
            background: `-webkit-linear-gradient(${TYPE[type]?.bgColor1},${TYPE[type]?.bgColor2})`,
          }}
        >
          <div className={styles.cardContainer}>
            <div className={styles.header}>
              <div
                className={styles.type}
                style={{
                  //TODO
                  // background: `linear-gradient(${TYPE[type]?.headerTextColor1},${TYPE[type]?.headerTextColor2}) `,
                  // backgroundClip: "text",
                  color: TYPE[type]?.headerTextColor2,
                }}
              >
                {TYPE[type]?.text}
              </div>
              <div className={styles.comment}>
                {orderData?.content.pack_comment}
              </div>
            </div>
            <div className={styles.cardList}>
              <Grid columns={5} gap={[8, 0]}>
                {items.map((item, index) => {
                  return (
                    <Grid.Item key={index}>
                      <div className={styles.cardContainer}>
                        <div className={styles.card}>
                          <img
                            className={styles.image}
                            src={item.image}
                            alt={item.card_name}
                          />
                          <div className={styles.cardData}>
                            <div
                              className={styles.comment}
                              data-stroke={item.comment ? item.comment : ""}
                              style={{ opacity: !item.comment && 0 }}
                            >
                              {item.comment}
                            </div>
                            <div
                              className={styles.amount}
                              data-stroke={
                                moneyFormat(item.amount) !== "0"
                                  ? moneyFormat(item.amount)
                                  : ""
                              }
                              style={{ opacity: item.amount === "0" && 0 }}
                            >
                              {moneyFormat(item.amount)}
                            </div>
                            <div
                              className={styles.quota}
                              style={{
                                background: `linear-gradient(${TYPE[type]?.bgColor1},${TYPE[type]?.bgColor2})`,
                              }}
                            >
                              <div className={styles.quotaValue}>
                                {item.quota}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.name}>{item.card_name}</div>
                      </div>
                    </Grid.Item>
                  );
                })}
              </Grid>
            </div>
          </div>
        </div>
      </div>
    );
  };
  return (
    <Drawer
      open={open}
      extra={null}
      closeIcon={null}
      width="100%"
      className="order-photo-drawer"
      onClose={null}
    >
      <Header
        title={"商品圖"}
        extra={true}
        drawer={true}
        toPage={"/order"}
        orderId={orderId}
        orderData={orderData?.content}
        setOpenOrderDrawer={setOpenOrderDrawer}
        setOpenOrderPhotoDrawer={setOpenOrderPhotoDrawer}
        isOpenDrawer={isOpenDrawer}
        items={items}
        setCopyItems={setCopyItems}
      />
      {isLoading ? (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <DotLoading />
          <span>加載中</span>
        </div>
      ) : (
        <div className={styles.drawerBody}>{renderPhoto()}</div>
      )}
      <ActionArea
        text={
          <span>下載圖片{loading && <DotLoading color="var(--white)" />}</span>
        }
        loading={loading}
        onClick={() => {
          const node = document.querySelectorAll("#node");
          setLoading(true);
          onClick(node);
        }}
      />
    </Drawer>
  );
};

export default OrderPhotoDrawer;
