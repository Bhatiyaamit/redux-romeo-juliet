import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const { loading, products, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Products</h2>

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <h4>{p.title}</h4>
          <p>₹ {p.price}</p>
          <img src={p.image} width="80" />
        </div>
      ))}
    </div>
  );
};

export default ProductList;