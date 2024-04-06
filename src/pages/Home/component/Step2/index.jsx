import { CheckCircleTwoTone, CopyOutlined } from "@ant-design/icons";
import { Result } from "antd";
import { useNavigate } from "react-router-dom";
import { copyText } from "../../../../plugins/copyText";
import styles from "./style.module.scss";
import "./style.scss";

const Step2 = ({ orderId }) => {
  const navigate = useNavigate();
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
            onClick={(e) => copyText(orderId)}
          >
            {orderId}
            <CopyOutlined />
          </span>
        </>
      }
      extra={
        <div
          className={styles.btn}
          onClick={() => navigate(`/order/${orderId}`)}
        >
          查看訂單
        </div>
      }
    />
  );
};

export default Step2;
