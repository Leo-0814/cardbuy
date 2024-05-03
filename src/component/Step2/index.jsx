import { CheckCircleTwoTone, CopyOutlined } from "@ant-design/icons";
import { Result } from "antd";
import { useNavigate } from "react-router-dom";
import { copyText } from "../../plugins/common";
import styles from "./style.module.scss";
import "./style.scss";

const Step2 = ({ resOrderData }) => {
  const navigate = useNavigate();
  return (
    <Result
      style={{ padding: "40px 12px" }}
      status="success"
      icon={<CheckCircleTwoTone twoToneColor="#52c41a" />}
      title="提交成功"
      subTitle={
        <div>
          <div className={styles.orderRow}>
            訂單網址 :{" "}
            <span
              className={styles.orderData}
              onClick={(e) => copyText(resOrderData.shortUrl)}
            >
              {resOrderData.shortUrl}
              <CopyOutlined />
            </span>
          </div>
          <div className={styles.orderRow}>
            訂單編號 :{" "}
            <span
              className={styles.orderData}
              onClick={(e) => copyText(resOrderData.packId)}
            >
              #{resOrderData.packId}
              <CopyOutlined />
            </span>
          </div>
        </div>
      }
      extra={
        <div
          className={styles.btn}
          onClick={() => {
            navigate(`/order/${resOrderData.packId}`);
          }}
        >
          查看訂單
        </div>
      }
    />
  );
};

export default Step2;
