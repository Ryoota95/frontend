import { useState } from "react";
import ProductCard from "./component/product";

type Product = {
  name: string;
  price: number;
 
};

function App() {
  const [count, setCount] = useState<number>(0);

  const products: Product[] = [
    {
      name: "Sepatu",
      price: 200000,
      
    },
    {
      name: "Tas",
      price: 150000,
    
    },
  ];

  const handleAdd = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>Product List</h1>
      <h2>Cart: {count}</h2>

      {products.map((item, index) => (
        <ProductCard
          key={index}
          name={item.name}
          price={item.price}
         
          onAdd={handleAdd}
        />
      ))}
    </div>
  );
}

export default App;