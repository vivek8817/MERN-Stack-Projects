import React,  { useEffect, useState } from 'react'
import API from './api/axios'

const App = () => {

   const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);

  // 🔥 debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // fetch products
  const fetchProducts = async () => {
    try {
      const res = await API.get(
        `/products?search=${debouncedSearch}&category=${category}&sort=${sort}&page=${page}&limit=2`
      );

      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  // call API when state changes
  useEffect(() => {
    fetchProducts();
  }, [debouncedSearch, category, sort, page]);

  
  return (
    <div>
      <h1>Products</h1>

      {/* 🔍 Search */}
      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🎯 Category */}
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">All</option>
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion</option>
      </select>

      {/* ↕ Sorting */}
      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Default</option>
        <option value="price">Price Low → High</option>
        <option value="-price">Price High → Low</option>
      </select>

      {/* 📄 Pagination */}
      <button onClick={() => setPage(page > 1 ? page - 1 : 1)}>
        Prev
      </button>
      <button onClick={() => setPage(page + 1)}>
        Next
      </button>

      {/* Products */}
      {products.map((p) => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.price}</p>
        </div>
      ))}
    </div>
  )
}

export default App