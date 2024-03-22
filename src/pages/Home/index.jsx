import React, { useState } from "react";
import { CardSelectArea, Header, Search } from "./component";
import CardList from "./component/CardList/index.jsx";

import { useGetCardSeries } from "./hooks/index.hooks.js";
import styles from "./style.module.scss";

const Home = () => {
  const [searchValue, setSearchValue] = useState({
    card_name: "",
    card_type: [],
    energy_type: [],
    galleries_id: [],
    game_mark: [],
  });
  const [localSearchValue, setLocalSearchValue] = useState(searchValue);
  const [cardSelect, setCardSelect] = useState([]);

  const { data: galleriesItems } = useGetCardSeries();

  const handleRemoveCard = (id) => {
    return setCardSelect((prev) => prev.filter((card) => card.id !== id));
  };
  return (
    <div className={styles.home}>
      <Header />
      <Search
        setSearchValue={setSearchValue}
        localSearchValue={localSearchValue}
        setLocalSearchValue={setLocalSearchValue}
        galleriesItems={galleriesItems}
      />
      <CardList
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        setLocalSearchValue={setLocalSearchValue}
        cardSelect={cardSelect}
        setCardSelect={setCardSelect}
        handleRemoveCard={handleRemoveCard}
      />
      <CardSelectArea
        cardSelect={cardSelect}
        setCardSelect={setCardSelect}
        handleRemoveCard={handleRemoveCard}
        galleriesItems={galleriesItems}
      />
    </div>
  );
};

export default Home;
