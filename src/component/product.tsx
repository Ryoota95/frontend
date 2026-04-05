import { useState } from "react";

type ProductCardProps = {
  name: string;
  price: number;
  
  onAdd: () => void;
};

export default function ProductCard({
  name,
  price,
 
  onAdd,
}: ProductCardProps) {
  const [added, setAdded] = useState<boolean>(false);

  const handleClick = () => {
    setAdded(true);
    onAdd();
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10 }}>
     
      <h3>{name}</h3>
      <p>Rp {price}</p>

      <button
        onClick={handleClick}
        style={{backgroundColor: added ? "green" : "blue",color: "white",}}
      >
        {added ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}