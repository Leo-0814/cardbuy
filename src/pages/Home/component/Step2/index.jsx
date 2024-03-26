import { CheckCircleTwoTone, CopyOutlined } from "@ant-design/icons";
import { Result } from "antd";
import { copyText } from "../../../../plugins/copyText";
import styles from "./style.module.scss";
import "./style.scss";

const Step2 = ({ order_number }) => {
  return (
    <Result
      style={{ padding: "40px 12px" }}
      status="success"
      icon={<CheckCircleTwoTone twoToneColor="#52c41a" />}
      title="提交成功"
      subTitle={
        <>
          訂單編號 :{" "}
          <span
            className={styles.orderNumber}
            onClick={(e) => copyText(e.target.textContent)}
          >
            {order_number || "asdasd"}
            <CopyOutlined />
          </span>
        </>
      }
      extra={<div className={styles.btn}>查看訂單</div>}
    />
  );
};

export default Step2;
