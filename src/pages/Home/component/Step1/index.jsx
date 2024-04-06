import { CardDetail } from "../../../../component";
import styles from "./style.module.scss";

const Step1 = ({ items, fieldsValue }) => {
  const findValue = (title, item) => {
    const targetName = title + "_" + item.card_id;
    return fieldsValue[targetName];
  };
  return (
    <div className={styles.formContainer}>
      <CardDetail
        type={fieldsValue.type}
        describe={fieldsValue.comment}
        items={items}
        findValue={findValue}
      />
    </div>
  );
};

export default Step1;
