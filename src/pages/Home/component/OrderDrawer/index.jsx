import {
  CaretRightOutlined,
  CloseOutlined,
  LeftOutlined,
} from "@ant-design/icons";
import { Button, Drawer, Form, Input, Radio, Steps } from "antd";
import { energyItems, energyList } from "../../enumeration/energyItemsEnum";
import { gameMarkItems } from "../../enumeration/gameMarkItemsEnum";
import { typeItems } from "../../enumeration/typeItemsEnum";
import styles from "./style.module.scss";
import "./style.scss";

const OrderDrawer = ({
  openOrderDrawer,
  setOpenOrderDrawer,
  items,
  galleriesItems,
}) => {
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
  const findEnum = (targetName, targetEnum, type = "") => {
    if (type === "energy") {
      const target = energyList.filter((item) => item.name === targetName);
      return target[0]?.img;
    } else {
      const target = targetEnum.filter((item) => item.value === targetName);
      return target[0]?.displayName;
    }
  };
  return (
    <Drawer
      className={`order-drawer`}
      title="成立訂單"
      width="100%"
      onClose={() => setOpenOrderDrawer(false)}
      open={openOrderDrawer}
      extra={<CloseOutlined onClick={() => setOpenOrderDrawer(false)} />}
      closeIcon={
        true ? (
          <LeftOutlined style={{ color: "var(--text5)", fontSize: "16px" }} />
        ) : (
          ""
        )
      }
    >
      <Steps
        current={1}
        size="small"
        labelPlacement="vertical"
        items={stepItems}
        responsive={false}
      />
      <Form
        form={form}
        name="order"
        // labelCol={{
        //   span: 8,
        // }}
        // wrapperCol={{
        //   span: 16,
        // }}
        // style={{
        //   maxWidth: 600,
        // }}
        initialValues={{
          remember: true,
        }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item name="type">
          <div className={styles.buyOrSellContainer}>
            <Radio.Group defaultValue={0}>
              <Radio value={0}>收購</Radio>
              <Radio value={1}>出售</Radio>
            </Radio.Group>
          </div>
        </Form.Item>
        <Form.Item name="describe">
          <div className={`${styles.describeContainer} describe-container`}>
            <Input
              showCount
              maxLength={100}
              rows={2}
              placeholder="添加訂單附加說明 (選填)"
            />
          </div>
        </Form.Item>
        {items &&
          items.map((item, index) => {
            return (
              <>
                <div className={styles.container} key={index}>
                  <div className={styles.container__left}>
                    <img
                      className={styles.container__left__image}
                      src={item.image}
                      alt={item.card_name}
                    />
                    <div className={styles.container__left__data}>
                      <div className={styles.left__data__name}>
                        {item.card_name}
                      </div>
                      <div className={styles.left__data__filter}>
                        <img
                          className={styles.data__filter__energy}
                          src={findEnum(
                            item.energy_type,
                            energyItems,
                            "energy"
                          )}
                          alt={item.energy_type}
                        />
                        <div className={styles.data__filter__mark}>
                          {findEnum(item.game_mark, gameMarkItems)}
                        </div>
                        <div className={styles.data__filter__galleries}>
                          {findEnum(item.galleries_id, galleriesItems)}
                        </div>
                        <CaretRightOutlined
                          style={{
                            fontSize: "8px",
                            color: "var(--text4)",
                            margin: "0 4px",
                          }}
                        />
                        <div className={styles.data__filter__type}>
                          {findEnum(item.card_type, typeItems)}
                        </div>
                      </div>
                      <div className={styles.left__data__describe}>
                        <Form.Item name="describe">
                          <div className={`item-describe`}>
                            <Input placeholder="添加備註" />
                          </div>
                        </Form.Item>
                      </div>
                      <div className={styles.left__data__price}>
                        <Form.Item name="describe">
                          <div className={`item-price`}>
                            <Input value={0} />
                          </div>
                        </Form.Item>
                      </div>
                    </div>
                  </div>
                  <div className={styles.container__right}></div>
                </div>
              </>
            );
          })}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Check
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default OrderDrawer;
