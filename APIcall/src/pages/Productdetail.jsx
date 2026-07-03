import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import "./productdetail.css"

const ProductDetail = () => {
  const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`)
      setProduct(response.data);
    } catch (error) {
      setError("Something went wrong")
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!product) {
    return <h2>No Data Found</h2>;
  }

  return (
    <div className="detail-container">
      <h2>{product.title}</h2>

      <p>
        <strong>Description:</strong> {product.description}
      </p>

      <p>
        <strong>Width:</strong> {product.dimensions.width}
      </p>

      <p>
        <strong>Height:</strong> {product.dimensions.height}
      </p>

      <p>
        <strong>Depth:</strong> {product.dimensions.depth}
      </p>
    </div>
  );
}

export default ProductDetail;