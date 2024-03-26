import { CloseOutlined, LeftOutlined } from "@ant-design/icons";
import { Drawer, Form, Steps } from "antd";
import { useState } from "react";
import Step0 from "../Step0";
import Step1 from "../Step1";
import Step2 from "../Step2";
import styles from "./style.module.scss";
import "./style.scss";

const OrderDrawer = ({
  openOrderDrawer,
  setOpenOrderDrawer,
  items,
  galleriesItems,
}) => {
  const [step, setStep] = useState(0);
  const [form] = Form.useForm();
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
  const onFinish = (values) => {
    console.log("Success:", values);
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
    console.log(form.getFieldsValue());
  };

  const handleClickNext = () => {
    setStep((prev) => prev + 1);
  };
  const handleClose = () => {
    setOpenOrderDrawer(false);
    form.resetFields();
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
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          {step === 0 ? (
            <Step0 items={items} galleriesItems={galleriesItems} form={form} />
          ) : step === 1 ? (
            <Step1 items={items} fieldsValue={form.getFieldsValue()} />
          ) : (
            <Step2 />
          )}
        </Form>
        {step === 0 || step === 1 ? (
          <div className={styles.submitBtn} onClick={handleClickNext}>
            <div className={styles.btnText}>
              {step === 0 ? "下一步" : "確認，成立訂單"}
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </Drawer>
  );
};

export default OrderDrawer;
