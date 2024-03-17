import { useEffect, useState } from "react";
import "react-photo-view/dist/react-photo-view.css";
import sort from "../../../Home/images/sort.png";
import {
  useGetCardHot,
  useGetCardSearch,
  useGetCardSeries,
} from "../../hooks/index.hooks";
import magnifier from "../../images/magnifier.png";
import CardSelectArea from "./component/CardSelectArea";
import ListSkeleton from "./component/ListSkeleton";
import PreviewCard from "./component/PreviewCard";
import Search from "./component/Search";
import styles from "./style.module.scss";

const CardList = () => {
  const [showPrev, setShowPrev] = useState(false);
  const [showSelectCard, setShowSelectCard] = useState(false);
  const [cardSrc, setCardSrc] = useState(null);
  const [cardSelect, setCardSelect] = useState([]);
  const [cardSearchData, setCardSearchData] = useState([]);
  const {
    data: cardSearch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isLoading: isCardSearchLoading,
    isError: isTransactionError,
  } = useGetCardSearch(
    {
      enabled: false,
    },
    { card_name: "皮" }
  );
  console.log(cardSearch, isCardSearchLoading);
  const { data: cardSeries } = useGetCardSeries();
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
    if (!showSelectCard) return;
    return setCardSelect((prev) => prev.filter((card) => card.id !== id));
  };
  const isSelected = (id) => {
    let selectedId = [];
    cardSelect.map((card) => selectedId.push(card.id));
    return selectedId.includes(id);
  };

  useEffect(() => {
    if (cardSearch) {
      setCardSearchData(cardSearch.pages[0].data);
    }
  }, [cardSearch]);
  return (
    <>
      <Search />
      <div className={styles.cardList}>
        <div className={styles.cardList__header}>
          <div className={styles.cardList__header__context}>
            <span style={{ color: "var(--text5)", fontWeight: "500" }}>
              "皮卡丘"
            </span>
            搜尋結果(145)
          </div>
          <div className={styles.cardList__header__sort}>
            <img className={styles.header__sort__img} src={sort} alt="sort" />
            <span className={styles.header__sort__text}>排序</span>
          </div>
        </div>
        {isCardSearchLoading ? (
          <ListSkeleton containerStyle={{ padding: "16px 0" }} />
        ) : (
          <div className={styles.cardList__cardArea}>
            {cardSearchData?.map((card) => {
              return (
                <div
                  className={styles.cardList__cardArea__card}
                  key={card.id}
                  onClick={() => {
                    handleAddCard(card);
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
            })}
          </div>
        )}

        <div className={styles.bottomText}>
          {isCardSearchLoading
            ? "圖片加載中..."
            : !cardSearchData
            ? "查無卡片資料"
            : "已經最底了"}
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
