import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const fetchProducts = async () => {
    try {
      const res = await API.get(
        `/products?search=${search}&page=${page}&limit=5`
      );
      setProducts(res.data.products);
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, page]);

  const handleDelete = async (id) => {
  try {
    await API.delete(`/products/${id}`);
    fetchProducts();
  } catch (err) {
    console.log(err.response?.data?.message);
  }
};

  return (
    <div>
      <h1>Products</h1>

      <Link to="/create">Create Product</Link>

      <br />

      {/* 🔍 Search */}
      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📄 Pagination */}
      <button onClick={() => setPage(page - 1)}>Prev</button>
      <button onClick={() => setPage(page + 1)}>Next</button>

      {products.map((p) => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.price}</p>

          <Link to={`/edit/${p._id}`}>Edit</Link>
          <button onClick={() => handleDelete(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Products;