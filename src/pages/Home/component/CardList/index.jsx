import {
  Dialog,
  DotLoading,
  ErrorBlock,
  Footer,
  PullToRefresh,
} from "antd-mobile";
import { useEffect, useRef, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-photo-view/dist/react-photo-view.css";
import { queryClient } from "../../../..";
import { queryKey } from "../../../../enumerations/queryKey";
import { statusRecord } from "../../../../enumerations/statusRecord";
import { useLazyLoad } from "../../../../hooks/lazyLoad/lazyLoad.hooks";
import { useGetCardSearch } from "../../hooks/index.hooks";
import PreviewCard from "../PreviewCard";
import styles from "./style.module.scss";
import "./style.scss";

const CardList = ({
  searchValue,
  cardSelect,
  setCardSelect,
  handleRemoveCard,
  openFilterDrawer,
  openHotRender,
}) => {
  const [showPrev, setShowPrev] = useState(false);
  const [cardSrc, setCardSrc] = useState(null);
  const [cardSearchData, setCardSearchData] = useState(null);
  const [params, setParams] = useState(null);

  const observer = useRef(null);
  const {
    data: cardSearch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    refetch: refetchCardSearch,
    isLoading: isCardSearchLoading,
    isError: isCardSearchError,
    isRefetching,
  } = useGetCardSearch(
    {
      getNextPageParam: (lastPage, pages) => {
        if (pages?.length < lastPage?.last_page) {
          return pages?.length + 1;
        } else {
          return undefined;
        }
      },
      enabled: !openFilterDrawer && !openHotRender && !!params,
    },
    params
  );
  const lazyLoad = useLazyLoad({
    triggerRef: observer,
    hasNextPage: hasNextPage,
    fetchNextPage: fetchNextPage,
    isFetching: isFetchingNextPage,
  });

  const handleClickPreview = (e, src) => {
    e.stopPropagation();
    setShowPrev(true);
    setCardSrc(src);
  };
  const handleAddCard = (card) => {
    if (isSelected(card.card_id)) return;
    setCardSelect((prev) => [...prev, card]);
  };
  const isSelected = (id) => {
    let selectedId = [];
    cardSelect.map((card) => selectedId.push(card.card_id));
    return selectedId.includes(id);
  };

  useEffect(() => {
    if (cardSearch) {
      setCardSearchData(cardSearch);
    }
  }, [cardSearch]);
  useEffect(() => {
    if (searchValue)
      setParams({
        card_name: searchValue.card_name,
        card_type: searchValue.card_type.join(","),
        energy_type: searchValue.energy_type.join(","),
        galleries_id: searchValue.galleries_id.join(","),
        game_mark: searchValue.game_mark.join(","),
      });
  }, [searchValue]);
  return (
    <>
      <div className={styles.cardList}>
        <div className={styles.header}>
          <div className={styles.result}>
            <span style={{ color: "var(--text5)", fontWeight: "500" }}>
              {searchValue?.card_name
                ? `"${searchValue?.card_name.trim()}"`
                : "全部"}
            </span>
            搜尋結果({cardSearchData?.pages[0]?.total || 0})
          </div>
          <div
            className={styles.sort}
            onClick={() => {
              Dialog.alert({
                title: "提示",
                content: "近期更新",
                closeOnMaskClick: true,
              });
            }}
          >
            <img
              className={styles.sortImg}
              src={`/images/sort.png`}
              alt="sort"
            />
            <span className={styles.sortText}>排序</span>
          </div>
        </div>
        {isCardSearchLoading ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <DotLoading />
            <span>加載中</span>
          </div>
        ) : !cardSearchData?.pages[0] ? (
          <ErrorBlock status="empty" />
        ) : (
          <>
            <div className={`${styles.cardArea} card-area`}>
              <PullToRefresh
                onRefresh={async () => {
                  queryClient.resetQueries({
                    queryKey: [queryKey.CARD, params],
                  });
                  await refetchCardSearch();
                }}
                renderText={(status) => {
                  return <div>{statusRecord[status]}</div>;
                }}
              >
                {cardSearchData?.pages?.map((perPageData, pageIndex) => {
                  return perPageData?.data?.map((card, index) => {
                    return (
                      <div
                        className={styles.card}
                        key={index}
                        onClick={() => {
                          isSelected(card.card_id)
                            ? handleRemoveCard(card.card_id)
                            : handleAddCard(card);
                        }}
                      >
                        <div className={styles.cardImgArea}>
                          <LazyLoadImage
                            className={styles.cardImg}
                            src={card.image}
                            alt={card.card_name}
                          />
                          <div
                            className={`${styles.cardMask} ${
                              isSelected(card.card_id) && styles.selected
                            }`}
                          >
                            <span className={styles.cardMaskText}>已選擇</span>
                          </div>
                        </div>
                        <img
                          className={styles.magnifier}
                          src={`/images/magnifier.png`}
                          alt="magnifier"
                          onClick={(e) => handleClickPreview(e, card.image)}
                        />
                      </div>
                    );
                  });
                })}
              </PullToRefresh>
            </div>
            {!hasNextPage && (
              <Footer
                label="没有更多了"
                style={{ backgroundColor: "var(--homeBg)" }}
              ></Footer>
            )}
          </>
        )}
        <div
          ref={observer}
          className={styles.loadingContainer}
          style={{ display: hasNextPage ? "flex" : "none" }}
        >
          <div style={{ textAlign: "center" }}>
            <DotLoading />
            <span>加載中</span>
          </div>
        </div>
      </div>
      <PreviewCard
        showPrev={showPrev}
        setShowPrev={setShowPrev}
        src={cardSrc}
      />
    </>
  );
};

export default CardList;
