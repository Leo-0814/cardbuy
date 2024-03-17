import { Form } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { t, i18n } = useTranslation();

  // 確認token
  // useEffect(() => {
  //   const checkTokenAsync = async () => {
  //     const token = localStorage.getItem("token");
  //     const adminToken2 = localStorage.getItem("adminToken2");

  //     if (!token || !adminToken2) {
  //       return;
  //     }

  //     const resGetInfo = await getInfo(token);
  //     const resGetUsers = await getUsers(adminToken2);
  //     if (resGetInfo && resGetUsers) {
  //       navigate("/home");
  //     } else {
  //       localStorage.removeItem("token");
  //       localStorage.removeItem("adminToken2");
  //     }
  //   };
  //   checkTokenAsync();
  // }, [navigate]);

  // 設定default語系
  // useEffect(() => {
  //   const defaultLang = localStorage.getItem("defaultLanguage");
  //   changeLanguage(defaultLang);
  // }, []);

  return <></>;
};

export default Login;
