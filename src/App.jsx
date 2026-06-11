import { useEffect, useState } from "react";
import api from "./services/api";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Sidebar from "./components/Sidebar";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import Pagination from "./components/Pagination";

import {
  ToastContainer,
  toast,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [products, setProducts] =
    useState([]);

  const [categories,
    setCategories] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  const [error,
    setError] =
    useState("");

  const [search,
    setSearch] =
    useState("");

  const [category,
    setCategory] =
    useState("all");

  const [sort,
    setSort] =
    useState("");

  const [selectedProduct,
    setSelectedProduct] =
    useState(null);

  const [cart,
    setCart] =
    useState([]);

  const [currentPage,
    setCurrentPage] =
    useState(1);

  const perPage = 8;

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const productRes =
        await api.get("/products");

      const categoryRes =
        await api.get(
          "/products/categories"
        );

      setProducts(
        productRes.data
      );

      setCategories(
        categoryRes.data
      );
    } catch {
      setError(
        "Gagal mengambil data"
      );
    } finally {
      setLoading(false);
    }
  }

  let filtered = [...products];

  if (category !== "all") {
    filtered = filtered.filter(
      (p) =>
        p.category === category
    );
  }

  if (search) {
    filtered = filtered.filter(
      (p) =>
        p.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );
  }

  if (sort === "asc") {
    filtered.sort(
      (a, b) =>
        a.price - b.price
    );
  }

  if (sort === "desc") {
    filtered.sort(
      (a, b) =>
        b.price - a.price
    );
  }

  const totalPages =
    Math.ceil(
      filtered.length /
        perPage
    );

  const currentData =
    filtered.slice(
      (currentPage - 1) *
        perPage,
      currentPage * perPage
    );

  const addCart = (
    product
  ) => {
    setCart([
      ...cart,
      product,
    ]);

    toast.success(
      "Produk ditambahkan!"
    );
  };

  if (loading)
    return <h1>Loading...</h1>;

  if (error)
    return <h1>{error}</h1>;

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        cart={cart}
      />

      <Banner />

      <div className="container">
        <Sidebar
          categories={
            categories
          }
          category={
            category
          }
          setCategory={
            setCategory
          }
          sort={sort}
          setSort={setSort}
        />

        <main className="products">
          {currentData.map(
            (product) => (
              <ProductCard
                key={
                  product.id
                }
                product={
                  product
                }
                onDetail={
                  setSelectedProduct
                }
                onAddCart={
                  addCart
                }
              />
            )
          )}
        </main>
      </div>

      <Pagination
        currentPage={
          currentPage
        }
        totalPages={
          totalPages
        }
        setCurrentPage={
          setCurrentPage
        }
      />

      <ProductModal
        product={
          selectedProduct
        }
        onClose={() =>
          setSelectedProduct(
            null
          )
        }
      />

      <ToastContainer />
    </>
  );
}

export default App;