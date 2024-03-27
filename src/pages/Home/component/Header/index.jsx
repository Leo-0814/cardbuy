import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { useLogin } from "../../../../context/LoginContext";
import styles from "./style.module.scss";
import InfoDrawer from "../InfoDrawer";

const Header = () => {
  const [openInfoDrawer, setOpenInfoDrawer] = useState(false);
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
          src={`/images/avatar.png`}
          alt="avatar"
          className={styles.personPhoto}
          onClick={() => setOpenInfoDrawer(true)}
        />
      ) : (
        <div className={styles.loginBtn} onClick={() => navigate("/login")}>
          登入
        </div>
      )}
      <InfoDrawer
        open={openInfoDrawer}
        onClose={() => setOpenInfoDrawer(false)}
      />
    </div>
  );
};

export default Header;
