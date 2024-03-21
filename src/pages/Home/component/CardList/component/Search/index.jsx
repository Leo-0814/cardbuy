import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import _ from "lodash";
import { useCallback, useState } from "react";
import FilterDrawer from "./component/FilterDrawer";
import styles from "./style.module.scss";

const Search = ({
  setSearchValue,
  openHotDrawer,
  setOpenHotDrawer,
  localSearchValue,
  setLocalSearchValue,
}) => {
  const [openFilterDrawer, setOpenFilterDrawer] = useState(false);

  const handleSearch = useCallback(
    _.debounce(
      (val) => {
        setSearchValue((prev) => {
          return { ...prev, card_name: val };
        });
      },
      [1000],
      { leading: false }
    ),
    []
  );
  const onSearchValueChange = (val) => {
    setLocalSearchValue((prev) => {
      return { ...prev, card_name: val };
    });
    handleSearch(val);
  };

  return (
    <div className={styles.searchContainer}>
      <Input
        className={styles.searchContainer__input}
        placeholder="請輸入要搜尋的內容"
        prefix={<SearchOutlined style={{ color: "var(--text3)" }} />}
        variant="filled"
        type={"search"}
        allowClear={true}
        value={localSearchValue.card_name}
        onChange={(e) => onSearchValueChange(e.target.value)}
        onClick={() => setOpenHotDrawer(true)}
        onFocus={(e) => setOpenHotDrawer(true)}
        onPressEnter={() => setOpenHotDrawer(false)}
      />
      <div
        className={styles.searchContainer__button}
        onClick={() => {
          openHotDrawer ? setOpenHotDrawer(false) : setOpenFilterDrawer(true);
        }}
      >
        {openHotDrawer ? "取消" : "篩選"}
      </div>
      <FilterDrawer
        openFilterDrawer={openFilterDrawer}
        setOpenFilterDrawer={setOpenFilterDrawer}
        setSearchValue={setSearchValue}
        localSearchValue={localSearchValue}
        setLocalSearchValue={setLocalSearchValue}
      />
    </div>
  );
};

export default Search;
