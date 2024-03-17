import { useNavigate } from "react-router-dom";
import logo from "../../../Home/images/logo.png";
import photo from "../../../Home/images/photo.png";
import styles from "./style.module.scss";

const Header = () => {
  //TODO
  const isLogin = true;
  const navigate = useNavigate();
  return (
    <div className={styles.header}>
      <div className={styles.header__left}>
        {/* <img
          src={hamburger}
          alt="logo"
          className={styles.header__left__hamburger}
        /> */}
        <img
          src={logo}
          alt="logo"
          className={styles.header__left__logo}
          onClick={() => navigate("/")}
        />
      </div>
      {isLogin ? (
        <img
          src={photo}
          alt="person"
          className={styles.header__right__personPhoto}
        />
      ) : (
        <div
          className={styles.header__right__loginBtn}
          onClick={() => navigate("/login")}
        >
          登入
        </div>
      )}
    </div>
  );
};

export default Header;
