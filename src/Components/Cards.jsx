import { useState } from 'react';
import styleCard from './Cards.module.css';

const Cards = ({ onSelect }) => {
  const [clothes, setClothes] = useState([]);
  const [fetched, setFetched] = useState(false);

  async function getData() {
    try {
      let response = await fetch("https://68ca8ce4430c4476c349f3fe.mockapi.io/api/v1/clothes");
      let data = await response.json();
      setClothes(data);
      setFetched(true);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  if (!fetched) {
    getData();
  }

  return (
    <div className={styleCard.cardContainer}>
      {clothes.map((item) => (
        <div onClick={()=> onSelect(item)} key={item.id} className={styleCard.card}>
          <img src={item.image} alt={item.title} />
          <div className={styleCard.details}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
