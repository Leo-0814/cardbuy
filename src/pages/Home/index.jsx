import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CardList from "./component/CardList/index.jsx";
import Header from "./component/Header/index.jsx";
import styles from "./style.module.scss";

const Home = () => {
  const [postingModal, setPostingModal] = useState(false);
  const [isOpenReplyPage, setIsOpenReplyPage] = useState(false);
  const [isOpenReplyModal, setIsOpenReplyModal] = useState(false);
  const [userList, setUserList] = useState([]);
  const [personInfo, setPersonInfo] = useState({
    account_id: "",
    account: "",
    real_name: "",
    remark: "",
    email: "",
  });
  const [postList, setPostList] = useState([]);
  const [postingContent, setPostingContent] = useState("");
  const [replyContainerId, setReplyContainerId] = useState("");
  const [replyModalInputValue, setReplyModalInputValue] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const [bannerList, setBannerList] = useState([]);

  // // 初始拿推文
  // useEffect(() => {
  //   const getPostsAsync = () => {
  //     //   try {
  //     //     const res = await getPosts()
  //     //     setPostList(res)

  //     //     if (searchParams.get('from') === 'setting') {
  //     //       setPostingModal(true)
  //     //     }
  //     //   } catch (error) {
  //     //     console.log(error)
  //     //   }
  //     // }
  //     db.ref("posts").on("value", (snapshot) => {
  //       let data = [];
  //       snapshot.forEach((item) => {
  //         data.push(item.val());
  //       });
  //       for (let item in data) {
  //         let post = data[item];
  //         if (!post.hasOwnProperty("like")) {
  //           post["like"] = [];
  //         } else {
  //           let likeArr = [];
  //           for (let item in post.like) {
  //             likeArr.push(post.like[item]);
  //           }
  //           post.like = likeArr;
  //         }
  //         if (!post.hasOwnProperty("reply")) {
  //           post["reply"] = [];
  //         } else {
  //           let replyArr = [];
  //           for (let item in post.reply) {
  //             replyArr.push(post.reply[item]);
  //           }
  //           post.reply = replyArr.reverse();
  //         }
  //       }
  //       setPostList(data.reverse());
  //     });
  //   };
  //   getPostsAsync();
  // }, []);

  // useEffect(() => {
  //   if (searchParams.get("from") === "setting") {
  //     setPostingModal(true);
  //   }
  // }, [searchParams]);

  // // 確認token
  // useEffect(() => {
  //   const checkTokenAsync = async () => {
  //     const token = localStorage.getItem("token");
  //     const adminToken2 = localStorage.getItem("adminToken2");
  //     if (!token || !adminToken2) {
  //       navigate("/login");
  //       return;
  //     }

  //     const resGetInfo = await getInfo(token);
  //     const resGetUsers = await getUsers(adminToken2);
  //     if (resGetInfo && resGetUsers) {
  //       setPersonInfo(resGetInfo);
  //       setUserList(resGetUsers);
  //     } else {
  //       localStorage.removeItem("token");
  //       localStorage.removeItem("adminToken2");
  //       navigate("/login");
  //     }
  //   };
  //   checkTokenAsync();
  // }, [navigate]);

  // // 設定語系
  // useEffect(() => {
  //   const defaultLang = localStorage.getItem("defaultLanguage");
  //   changeLanguage(defaultLang);
  // }, []);

  // // 初始拿Banner
  // useEffect(() => {
  //   const gerBannerAsync = async () => {
  //     try {
  //       const banner = await getBanner();
  //       const bannerOfPromotion = await getBannerOfPromotion();

  //       if (banner && bannerOfPromotion) {
  //         let allBanner = banner.concat(bannerOfPromotion);
  //         setBannerList(allBanner);
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   gerBannerAsync();
  // }, []);

  return (
    <div className={styles.home}>
      <Header />
      <CardList />
    </div>
  );
};

export default Home;
