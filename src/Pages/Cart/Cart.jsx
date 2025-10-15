import { fetchProducts } from "@/store/productsSlice/productsSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Cart() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  return (
    <div>
      <h1>🛍️ Fake Store Products</h1>

      <button onClick={() => dispatch(fetchProducts())}>Load Products</button>

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.title} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
