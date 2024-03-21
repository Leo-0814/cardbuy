import { Spin } from "antd";
import { useEffect, useRef, useState } from "react";
import "react-photo-view/dist/react-photo-view.css";
import { BasicDrawer } from "../../../../component";
import ListSkeleton from "../../../../component/ListSkeleton";
import { useLazyLoad } from "../../../../hooks/lazyLoad/lazyLoad.hooks";
import sort from "../../../Home/images/sort.png";
import { useGetCardHot, useGetCardSearch } from "../../hooks/index.hooks";
import magnifier from "../../images/magnifier.png";
import CardSelectArea from "./component/CardSelectArea";
import PreviewCard from "./component/PreviewCard";
import Search from "./component/Search";
import styles from "./style.module.scss";

const CardList = () => {
  const [showPrev, setShowPrev] = useState(false);
  const [showSelectCard, setShowSelectCard] = useState(false);
  const [cardSrc, setCardSrc] = useState(null);
  const [cardSelect, setCardSelect] = useState([]);
  const [searchValue, setSearchValue] = useState({
    card_name: "",
    card_type: [],
    energy_type: [],
    galleries_id: [],
    game_mark: [],
  });
  const [cardSearchData, setCardSearchData] = useState(null);
  const [inputFocus, setInputFocus] = useState(true);

  const observer = useRef(null);
  const {
    data: cardSearch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    refetch: refetchCardSearch,
    isLoading: isCardSearchLoading,
    isError: isCardSearchError,
  } = useGetCardSearch(
    {
      enabled: true,
    },
    {
      card_name: searchValue.card_name,
      card_type: searchValue.card_type.join(","),
      energy_type: searchValue.energy_type.join(","),
      galleries_id: searchValue.galleries_id.join(","),
      game_mark: searchValue.game_mark.join(","),
    }
  );
  const lazyLoad = useLazyLoad({
    triggerRef: observer,
    hasNextPage: hasNextPage,
    fetchNextPage: fetchNextPage,
    isFetching: isFetchingNextPage,
  });
  const { data: cardHot } = useGetCardHot();
  const handleClickPreview = (e, src) => {
    e.stopPropagation();
    setShowPrev(true);
    setCardSrc(src);
  };
  const handleAddCard = (card) => {
    if (isSelected(card.id)) return;
    setCardSelect((prev) => [...prev, card]);
  };
  const handleRemoveCard = (id) => {
    return setCardSelect((prev) => prev.filter((card) => card.id !== id));
  };
  const isSelected = (id) => {
    let selectedId = [];
    cardSelect.map((card) => selectedId.push(card.id));
    return selectedId.includes(id);
  };
  useEffect(() => {
    refetchCardSearch();
  }, [searchValue]);

  useEffect(() => {
    if (cardSearch) {
      setCardSearchData(cardSearch);
    }
  }, [cardSearch]);
  return (
    <>
      <Search searchValue={searchValue} setSearchValue={setSearchValue} />
      <div className={styles.cardList}>
        {inputFocus ? (
          <BasicDrawer
            open={inputFocus}
            closeIcon={null}
            placement="top"
            getContainer={false}
          />
        ) : (
          <div className={styles.cardList__header}>
            <div className={styles.cardList__header__context}>
              <span style={{ color: "var(--text5)", fontWeight: "500" }}>
                {searchValue?.card_name
                  ? `"${searchValue?.card_name.trim()}"`
                  : "全部"}
              </span>
              搜尋結果({cardSearchData?.pages[0]?.total || 0})
            </div>
            <div className={styles.cardList__header__sort}>
              <img className={styles.header__sort__img} src={sort} alt="sort" />
              <span className={styles.header__sort__text}>排序</span>
            </div>
          </div>
        )}
        {isCardSearchLoading ? (
          <ListSkeleton containerStyle={{ padding: "16px 0" }} />
        ) : (
          <div className={styles.cardList__cardArea}>
            {cardSearchData?.pages?.map((perPageData, pageIndex) => {
              return perPageData?.data?.map((card, index) => {
                return (
                  <div
                    className={styles.cardList__cardArea__card}
                    key={card.id}
                    onClick={() => {
                      isSelected(card.id)
                        ? handleRemoveCard(card.id)
                        : handleAddCard(card);
                    }}
                  >
                    <div className={styles.cardArea__card__img}>
                      <img
                        className={styles.card__img__image}
                        src={card.image}
                        alt={card.card_name}
                      />
                      <div
                        className={`${styles.card__img__cover} ${
                          isSelected(card.id) && styles.selected
                        }`}
                      >
                        <span className={styles.img__cover__text}>已選擇</span>
                      </div>
                    </div>
                    <img
                      className={styles.cardArea__card__magnifier}
                      src={magnifier}
                      alt="magnifier"
                      onClick={(e) => handleClickPreview(e, card.image)}
                    />
                  </div>
                );
              });
            })}
          </div>
        )}
        <div
          ref={observer}
          className={styles.cardList__loadingContainer}
          style={{ display: hasNextPage ? "flex" : "none" }}
        >
          <Spin />
        </div>
      </div>
      <CardSelectArea
        cardSelect={cardSelect}
        handleRemoveCard={handleRemoveCard}
        showSelectCard={showSelectCard}
        setShowSelectCard={setShowSelectCard}
      />
      <PreviewCard
        showPrev={showPrev}
        setShowPrev={setShowPrev}
        src={cardSrc}
      />
    </>
  );
};

export default CardList;
