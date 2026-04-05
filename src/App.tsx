import { useEffect, useState } from "react";
import ProductCard from "./component/product";
import SearchBar from "./component/SearchBar";
import { searchProducts } from "./api/productApi";

type Product = {
  id?: number;
  name: string;
  price: number;
};

function App() {
  const [count, setCount] = useState<number>(0);
  const [query, setQuery] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);


  useEffect(() => {
    const timeout = setTimeout(() => {
      if (query) {
        fetchData(query);
      } else {
        setProducts([]);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  const fetchData = async (search: string) => {
    setLoading(true);
    try {
      const result = await searchProducts(search);

      
      const mapped = result.map((item: any) => ({
        id: item.id,
        name: item.title,
        price: item.price,
      }));

      setProducts(mapped);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>Product List</h1>
      <h2>Cart: {count}</h2>


      <SearchBar value={query} onChange={setQuery} />

      
      {loading && <p>Loading...</p>}


      {!loading && products.length === 0 && query && (
        <p>Produk tidak ditemukan</p>
      )}

      
      {products.map((item, index) => (
        <ProductCard
          key={item.id || index}
          name={item.name}
          price={item.price}
          onAdd={handleAdd}
        />
      ))}
    </div>
  );
}

export default App;