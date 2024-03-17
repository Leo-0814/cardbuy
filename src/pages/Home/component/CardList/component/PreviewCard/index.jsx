import clsx from "clsx";
import "react-photo-view/dist/react-photo-view.css";
import styles from "./style.module.scss";

const PreviewCard = ({ showPrev, setShowPrev, src }) => {
  return (
    <div className={clsx(styles.previewCard, { [styles.show]: showPrev })}>
      <div
        className={styles.previewCard__container}
        onClick={() => setShowPrev(false)}
      >
        <img
          className={styles.previewCard__container__card}
          src={src}
          alt="card"
        />
      </div>
    </div>
  );
};

export default PreviewCard;
