import colorless from "../images/colorless.png";
import darkness from "../images/darkness.png";
import dragon from "../images/dragon.png";
import fairy from "../images/fairy.png";
import fighting from "../images/fighting.png";
import fire from "../images/fire.png";
import grass from "../images/grass.png";
import lightning from "../images/lightning.png";
import metal from "../images/metal.png";
import psychic from "../images/psychic.png";
import water from "../images/water.png";
const energyList = [
  { img: colorless, name: "colorless", show_name: "無" },
  { img: darkness, name: "darkness", show_name: "闇" },
  { img: dragon, name: "dragon", show_name: "龍" },
  { img: fairy, name: "fairy", show_name: "妖" },
  { img: fighting, name: "fighting", show_name: "鬥" },
  { img: fire, name: "fire", show_name: "火" },
  { img: grass, name: "grass", show_name: "草" },
  { img: lightning, name: "lighting", show_name: "雷" },
  { img: metal, name: "metal", show_name: "鋼" },
  { img: psychic, name: "psychic", show_name: "超" },
  { img: water, name: "water", show_name: "水" },
];
const energyItems = [];
energyList.map((item) =>
  energyItems.push({
    displayName: (
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={item.img}
          alt={`${item.name}`}
          style={{ width: "20px", height: "20px", marginRight: "8px" }}
        />
        <div>{item.show_name}</div>
      </div>
    ),
    show_name: item.show_name,
    value: item.name,
    name: "energy",
  })
);

export default energyItems;
