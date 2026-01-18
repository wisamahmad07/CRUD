import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  ShopContext,
  // type Product,
  type ShopContextType,
} from "../contexts/ShopContext";
// import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// import axios from "axios";

interface ShopProviderProps {
  children: ReactNode;
}

const ShopProvider = ({ children }: ShopProviderProps) => {
  const currency = "Rs.";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  // const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState<string>("");
  const [showSearch, setShowSearch] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>("");
  const navigate = useNavigate();

  /* const getProductData = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  }; */

  /*  useEffect(() => {
    getProductData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); */

  useEffect(() => {
    if (!token && localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
    }
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  const value: ShopContextType = {
    // products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    navigate,
    token,
    setToken,
    backendUrl,
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopProvider;
