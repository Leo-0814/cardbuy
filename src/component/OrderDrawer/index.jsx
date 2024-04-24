import { CloseOutlined, LeftOutlined } from "@ant-design/icons";
import { Drawer, Form, Steps } from "antd";
import { Dialog, DotLoading } from "antd-mobile";
import { useState } from "react";
import { TYPE } from "../../enumerations/type";
import { usePackOrder } from "../../pages/Home/hooks/index.hooks";
import { userData } from "../../plugins/localStorage";
import CustomBtn from "../CustomBtn";
import Step0 from "../Step0";
import Step1 from "../Step1";
import Step2 from "../Step2";
import styles from "./style.module.scss";
import "./style.scss";

const OrderDrawer = ({
  openOrderDrawer,
  setOpenOrderDrawer,
  items,
  setItems,
  galleriesItems,
  orderData,
}) => {
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState({});
  const [resOrderData, setResOrderData] = useState("");
  const [form] = Form.useForm();
  const { mutate: packOrder, isPending } = usePackOrder();
  const stepItems = [
    {
      title: "編輯",
    },
    {
      title: "確認",
    },
    {
      title: "完成",
    },
  ];
  const onFinish = () => {
    const findCardId = () => {
      const cardId = [];
      Object.entries(fields).map((field) => {
        if (field[0].includes("price_")) {
          cardId.push(field[0].split("_")[1]);
          return cardId;
        }
        return cardId;
      });
      return cardId;
    };
    const findContent = (cardId) => {
      const content = [];
      cardId.map((id) => {
        let cardData = { cardId: id };
        Object.entries(fields).map((field) => {
          switch (field[0]) {
            case `quota_${id}`:
              return (cardData = { ...cardData, quota: field[1].toString() });
            case `price_${id}`:
              return (cardData = { ...cardData, amount: field[1].toString() });
            case `comment_${id}`:
              return (cardData = { ...cardData, comment: field[1] });
            default:
              return content;
          }
        });
        content.push(cardData);
        return content;
      });
      return content;
    };
    const findTotalAmount = (content) => {
      let totalAmount = 0;
      content.map((item) => {
        totalAmount += item.amount * item.quota;
        return totalAmount;
      });
      return totalAmount.toString();
    };
    const cardId = findCardId();
    const content = findContent(cardId);
    const totalAmount = findTotalAmount(content);
    packOrder(
      {
        userId: userData().userId,
        type: TYPE[fields.type].key,
        pack_amount: totalAmount,
        pack_comment: fields.comment,
        content,
      },
      {
        onSuccess: (data) => {
          setStep(2);
          setResOrderData(data);
        },
        onError: (error) => {
          console.log("pack order", error);
        },
      }
    );
  };

  const handleClickNext = async () => {
    const fields = form?.getFieldsValue();
    const findTotalQuota = () => {
      let _totalQuota = 0;
      Object.entries(fields).map((item) => {
        if (item[0].includes("quota")) _totalQuota += item[1];
        return item;
      });
      return _totalQuota;
    };
    const totalQuota = findTotalQuota();
    let dialogContent = "";
    if (step === 0 && fields.type === 2 && totalQuota !== 60) {
      if (totalQuota < 60) {
        dialogContent = "牌組卡牌數量少於60張卡片";
      } else if (totalQuota > 60) {
        dialogContent = "牌組卡牌數量超過60張卡片";
      }
      Dialog.alert({
        title: "提示",
        content: dialogContent,
        closeOnMaskClick: true,
      });
      return;
    }
    if (step === 1) {
      if (!isPending) onFinish();
      return;
    }
    setStep((prev) => prev + 1);
    setFields(form?.getFieldsValue());
  };
  const handleClose = () => {
    setOpenOrderDrawer(false);
    form?.resetFields();
    setStep(0);
  };
  return (
    <Drawer
      className="order-drawer"
      title="成立訂單"
      width="100%"
      onClose={() => setStep((prev) => prev - 1)}
      open={openOrderDrawer}
      extra={<CloseOutlined onClick={handleClose} />}
      closeIcon={
        step === 1 ? (
          <LeftOutlined style={{ color: "var(--text5)", fontSize: "16px" }} />
        ) : (
          <div style={{ width: "16px" }}></div>
        )
      }
    >
      <div className={styles.container}>
        <Steps
          current={step}
          size="small"
          labelPlacement="vertical"
          items={stepItems}
          responsive={false}
        />
        <Form
          form={form}
          name="order"
          initialValues={{
            remember: true,
          }}
          onFinish={onFinish}
          autoComplete="off"
        >
          {step === 0 ? (
            <Step0
              items={items}
              setItems={setItems}
              galleriesItems={galleriesItems}
              form={form}
              orderData={orderData?.content}
            />
          ) : step === 1 ? (
            <Step1 items={items} fieldsValue={fields} />
          ) : (
            <Step2 resOrderData={resOrderData} />
          )}
        </Form>
        {step === 0 || step === 1 ? (
          <CustomBtn
            onClick={handleClickNext}
            loading={isPending}
            style={{ backgroundColor: "var(--white)", marginTop: "-52px" }}
            text={
              step === 0 ? (
                "下一步"
              ) : (
                <span>
                  確認，成立訂單
                  {isPending && <DotLoading color="var(--white)" />}
                </span>
              )
            }
          />
        ) : (
          ""
        )}
      </div>
    </Drawer>
  );
};

export default OrderDrawer;
