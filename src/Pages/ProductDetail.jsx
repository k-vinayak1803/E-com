import  { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {

  const { id } = useParams();
  const [product , setProduct] = useState({});

  const fetchProduct = ()=>{
    fetch(`https://dummyjson.com/products/${id}`)
    .then(resp => resp.json())
    .then(data => setProduct(data))
  }

  useEffect(()=>{
    fetchProduct()
  },[])

  return (
    <div className="container mt-4">
        <h2>{product.title}</h2>
        <img src={product.thumbnail} alt={product.title} className="img-fluid m-3 border border-3" style={{float:'left'}}/>
        <p style={{clear:'right',padding:'3rem',fontSize:'1.5rem'}}>{product.description}</p>
        <h2>Price :${product.price}</h2>
    </div>
  );
}

export default ProductDetail;
