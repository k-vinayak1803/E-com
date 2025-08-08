import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import CategoryFilter from "../Components/CategoryFilter";
import Spinner3 from "../assets/Spinner-3.gif";
import SearchBar from "../Components/SearchBar";

function Home() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [search , setSearch] = useState('')

  let query = "https://dummyjson.com/products";

  const [category , setCategory] = useState('')    // displaying according tp Category
  
  if(category)
  {
    query=`https://dummyjson.com/products/category/${category}`
  }
  else if (search)
  {
    query= `https://dummyjson.com/products/search?q=${search}`
  }

  const fetchProducts = async () => {
    const res = await fetch(query);
    const data = await res.json();

    setProducts(data.products);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, [category,search]);

  return (
    <>
      <div className="container-fluid mt-4">
        <SearchBar setSearch={setSearch}/>
        
        <CategoryFilter setCategory={setCategory}/>

        {loading ? (
          <div className="text-center">
            <img src={Spinner3} alt="Loading..." width={100} className="" />
          </div>
        ) : (
          <div className="row justify-content-around">
            {products.map((product) => {
              return <ProductCard product={product} key={product.id} />;
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
