import { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home/Home";
import Shop from "./Pages/Shop/Shop";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Loading from "./components/Loading/Loading";
import ScrollToTop from "./components/ScrollToTop";

// The shopping pages above are in the first download. The rest arrive in
// small files of their own, fetched in the background once the page is idle.
const loaders = {
  Cart: () => import("./Pages/Cart/Cart"),
  Wishlist: () => import("./Pages/Wishlist/Wishlist"),
  About: () => import("./Pages/About/About"),
  Contact: () => import("./Pages/Contact/Contact"),
  Login: () => import("./Pages/Login/Login"),
  Register: () => import("./Pages/Register/Register"),
  ForgotPassword: () => import("./Pages/ForgotPassword/ForgotPassword"),
  Profile: () => import("./Pages/Profile/Profile"),
  Blog: () => import("./Pages/Blog/Blog"),
  ErrorPage: () => import("./Pages/errorPage/errorPage"),
};

const Cart = lazy(loaders.Cart);
const Wishlist = lazy(loaders.Wishlist);
const About = lazy(loaders.About);
const Contact = lazy(loaders.Contact);
const Login = lazy(loaders.Login);
const Register = lazy(loaders.Register);
const ForgotPassword = lazy(loaders.ForgotPassword);
const Profile = lazy(loaders.Profile);
const Blog = lazy(loaders.Blog);
const ErrorPage = lazy(loaders.ErrorPage);

const preloadPages = () => {
  if (navigator.connection?.saveData) return;
  // A failed preload is fine: the page is requested again when it is opened
  Object.values(loaders).forEach((load) => load().catch(() => {}));
};

function App() {
  useEffect(() => {
    let timer;
    const schedule = () => {
      timer = setTimeout(preloadPages, 1500);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", schedule);
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/productDetails/:id" element={<ProductDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/*" element={<ErrorPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
