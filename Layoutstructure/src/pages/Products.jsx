import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./product.css"



const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

    const navigate = useNavigate();




    const fetchProducts = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products);
    } catch (error) {
      setError("Something went wrong");
     } finally {
      setLoading(false);
    }
  };
    useEffect(() => {
   fetchProducts();
}, []);


 if (loading) {
    return <h2>Loading</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (products.length === 0) {
    return <h2>No Data Found</h2>;
  }



    
 
return (
    <div className="container">
      {products.map((product) => (
        <div
          className="card"
          key={product.id}
          onClick={() => navigate(`/products/${product.id}`)}
        >
          <img src={product.thumbnail} alt={product.title} />

          <h3>{product.title}</h3>

          <h4>${product.price}</h4>

          <div className="tags">
            {product.tags.map((tag, index) => (
              <span className="tag" key={index}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;