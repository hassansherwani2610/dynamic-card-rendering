import styleSide from "./Sidebar.module.css";

const Sidebar = ({ data }) => {
  if (!data) {
    return (
      <div className={styleSide.side}>
        <p className={styleSide.para}>Select an item to see details</p>
      </div>
    );
  }

  return (
    <div className={styleSide.side}>
      <div className={styleSide.sideContainer} key={data.id}> {/* key makes React re-mount on every new image container selection */}
        <div className={styleSide.selectedImg}>
          <img src={data.image} alt={data.title} />
        </div>
        <div className={styleSide.selectedDetails}>
          <p>TITLE: {data.title}</p>
          <p>DETAIL: {data.detail}</p>
          <p>BRAND: {data.brand}</p>
          <p>TEXTURE: {data.texture}</p>
          <p>CUSTOMIZATION: {data.customized}</p>
          <p>PRICE: {data.amount} RS</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
