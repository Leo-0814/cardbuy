import { Divider, message } from "antd";
import { Dialog } from "antd-mobile";
import { saveAs } from "file-saver";
import html2canvas from "html2canvas";
import JSZip from "jszip";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FacebookShareButton, LineShareButton } from "react-share";
import { CardDetail, Header, OrderDrawer } from "../../component";
import { NAME_DISPLAY, PRODUCTION_DOMAIN, PROTOCOL } from "../../config";
import { useGetCardSeries } from "../../hooks/cardSeries/cardSeries.hooks";
import Canvas2Image from "../../plugins/canvas2image";
import { copyText } from "../../plugins/common";
import { useGetOrder } from "../OrderDetail/hooks/index.hooks";
import ActionArea from "./component/ActionArea";
import actionAreaStyles from "./component/ActionArea/style.module.scss";
import OrderPhotoDrawer from "./component/OrderPhotoDrawer";
import styles from "./style.module.scss";

const OrderDetail = () => {
  const [items, setItems] = useState([]);
  const [copyItems, setCopyItems] = useState([]);
  const [openOrderDrawer, setOpenOrderDrawer] = useState(false);
  const [openOrderPhotoDrawer, setOpenOrderPhotoDrawer] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const orderId = window.location.pathname.split("/")[2];
  const { data: orderData, isSuccess } = useGetOrder({ orderId });
  const { data: galleriesItems } = useGetCardSeries();

  const path = `${PROTOCOL}://${PRODUCTION_DOMAIN}${window.location.pathname}`;
  const node = document.getElementById("node");
  const htmlToCanvas = async (_node) => {
    const zip = new JSZip();
    const date = new Date();
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    const filePreName = `${day}${hour}${minute}${second}`;
    for (let i = 0; i < _node.length; i++) {
      await html2canvas(_node[i], {
        useCORS: true,
      }).then(async (canvas) => {
        if (_node.length <= 0) return;
        if (_node.length <= 1) {
          Canvas2Image.saveAsPNG(canvas, canvas.width, canvas.height, orderId);
          return;
        }
        const addToZip = () => {
          return new Promise((resolve, reject) => {
            canvas.toBlob((blobObj) => {
              zip.file(`${filePreName}${orderId}_${i + 1}.png`, blobObj);
              resolve();
            });
          });
        };
        await addToZip();
      });
      if (i === _node.length - 1 && _node.length !== 0) {
        message.success("下載完成");
        setLoading(false);
        if (_node.length >= 2) {
          zip.generateAsync({ type: "blob" }).then((content) => {
            saveAs(content, `${NAME_DISPLAY}_${orderId}.zip`);
          });
        }
      }
    }
  };
  // const getImage = (node) => {
  //   htmlToImage
  //     .toPng(node)
  //     .then(function (dataUrl) {
  //       var img = new Image();
  //       img.src = dataUrl;
  //       // document.body.appendChild(img);
  //       console.log(node, dataUrl);
  //       // const zip = new JSZip();
  //       // zip.file("123.png", dataUrl);
  //       // zip.generateAsync({ type: "blob" }).then((content) => {
  //       //   FileSaver.saveAs(content, "222.zip");
  //       // });
  //     })
  //     .catch(function (error) {
  //       console.error("oops, something went wrong!", error);
  //     });
  // };
  const ACTION_BUTTONS = [
    {
      image: "/images/facebook.png",
      name: "Facebook",
      onClick: () => {},
      customBtn: (children) => (
        <FacebookShareButton
          url={path}
          className={actionAreaStyles.actionBtn}
          key="facebook"
        >
          {children}
        </FacebookShareButton>
      ),
    },
    {
      image: "/images/line.png",
      name: "LINE",
      onClick: () => {},
      customBtn: (children) => (
        <LineShareButton
          url={path}
          className={actionAreaStyles.actionBtn}
          key="line"
        >
          {children}
        </LineShareButton>
      ),
    },
    {
      image: "/images/copy_link.png",
      name: "複製連結",
      onClick: () => {
        copyText(path);
      },
    },
    {
      image: "/images/photo_catch.png",
      name: "擷取畫面",
      onClick: () => {
        htmlToCanvas(node);
      },
    },
    {
      image: "/images/more.png",
      name: "更多",
      onClick: () => {
        Dialog.alert({
          title: "提示",
          content: "近期更新",
          closeOnMaskClick: true,
        });
      },
    },
  ];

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
      <div className={styles.cardDetailContainer}>
        <CardDetail
          orderData={orderData?.content}
          showTotalArea={true}
          items={items}
          findValue={findValue}
        />
      </div>
      <ActionArea
        items={ACTION_BUTTONS}
        text="產出商品圖"
        onClick={() => setOpenOrderPhotoDrawer(true)}
      />
      <OrderDrawer
        openOrderDrawer={openOrderDrawer}
        setOpenOrderDrawer={setOpenOrderDrawer}
        items={copyItems}
        setItems={setCopyItems}
        galleriesItems={galleriesItems}
        orderData={orderData}
      />
      <OrderPhotoDrawer
        open={openOrderPhotoDrawer}
        setOpenOrderPhotoDrawer={setOpenOrderPhotoDrawer}
        items={items}
        type={orderData?.content?.type}
        onClick={htmlToCanvas}
        loading={loading}
        setLoading={setLoading}
      />
    </div>
  );
};

export default OrderDetail;
