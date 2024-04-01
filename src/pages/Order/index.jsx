import { Header } from "../../component";
import OrderList from "./component/OrderList";
import styles from "./style.module.scss";
import "./style.scss";

const Order = () => {
  return (
    <div className={styles.order}>
      <Header toPage="home" title="訂單總覽" />
      <OrderList />
    </div>
  );
};

export default Order;
