import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import styles from "./style.module.scss";

const Search = () => {
  return (
    <div className={styles.searchContainer}>
      <Input
        className={styles.searchContainer__input}
        placeholder="請輸入要搜尋的內容"
        prefix={<SearchOutlined style={{ color: "var(--text3)" }} />}
        variant="filled"
      />
      <div className={styles.searchContainer__button}>篩選</div>
    </div>
  );
};

export default Search;
