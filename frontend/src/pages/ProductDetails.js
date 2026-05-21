import { useLocation } from "react-router-dom";

function ProductDetails() {
  const { state } = useLocation();
  const product = state;

  return (
    <div className="container mt-5">
      <img src={product.image} width="300" />
      <h2>{product.name}</h2>
      <h4>₹{product.price}</h4>
      <p>{product.description}</p>
    </div>
  );
}
export default ProductDetails;