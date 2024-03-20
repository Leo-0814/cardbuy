import { BasicDrawer } from "../../../../../../../../../../component";

const Drawer = ({
  openDrawer,
  setOpenDrawer,
  onCheck,
  drawerItems,
  localSearchValue,
  title,
}) => {
  const onClose = () => {
    setOpenDrawer(false);
  };

  return (
    <BasicDrawer
      open={openDrawer}
      title={title}
      extra={null}
      items={drawerItems}
      onClose={onClose}
      showCheck={true}
      onCheck={onCheck}
      searchValue={localSearchValue}
    />
  );
};

export default Drawer;
