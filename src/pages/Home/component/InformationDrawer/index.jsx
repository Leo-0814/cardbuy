import { BasicDrawer } from "../../../../component";

const InformationDrawer = ({ open, onClose }) => {
  const items = [
    {
      displayName: "暱稱",
      name: "nickName",
    },
    {
      displayName: "性別",
      name: "gender",
    },
    {
      displayName: "手機",
      name: "phone",
    },
    {
      displayName: "生日",
      name: "birthday",
    },
  ];
  const contentSet = (item) => {
    const userData =
      localStorage.getItem("user_data") &&
      JSON.parse(localStorage.getItem("user_data"));
    switch (item.name) {
      case "nickName":
        return userData?.nickName ? userData?.nickName : "未設定";
      case "gender":
        return userData?.gender ? userData?.gender : "未設定";
      case "phone":
        return userData?.phone ? userData?.phone : "未設定";
      case "birthday":
        return userData?.birthday ? userData?.birthday : "未設定";
      default:
        break;
    }
  };
  return (
    <>
      <BasicDrawer
        open={open}
        title="個人資訊"
        extra={<></>}
        items={items}
        onClose={onClose}
        showContent={true}
        rightContainer="arrow"
        contentSet={contentSet}
      />
    </>
  );
};

export default InformationDrawer;
