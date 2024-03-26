import { useNavigate } from "react-router-dom";
import { useLogin } from "../../../../context/LoginContext";
import styles from "./style.module.scss";

const Header = () => {
  //TODO
  const { isLogin } = useLogin();
  const navigate = useNavigate();
  return (
    <div className={styles.header}>
      <div className={styles.leftContainer}>
        {/* <img
          src={hamburger}
          alt="logo"
          className={styles.header__left__hamburger}
        /> */}
        <img
          src={`/images/logo.png`}
          alt="logo"
          className={styles.logo}
          onClick={() => navigate("/")}
        />
      </div>
      {isLogin ? (
        <img
          src={`/images/photo.png`}
          alt="person"
          className={styles.personPhoto}
        />
      ) : (
        <div className={styles.loginBtn} onClick={() => navigate("/login")}>
          登入
        </div>
      )}
    </div>
  );
};

export default Header;
