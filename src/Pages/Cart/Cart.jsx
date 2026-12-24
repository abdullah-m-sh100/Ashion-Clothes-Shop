import Navbar from "../../components/Navbar/Navbar";
import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import CartSection from "../../components/Cart-section/Cart-section";
import Footer from "../../components/Footer/Footer";
import CartFinally from "../../components/Cart-finally/Cart-finally";
import InstagramSection from "../../components/Instagram_section/Instagram_section";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";
import EmptyText from "../../components/EmptyText";
import { FiShoppingBag } from "react-icons/fi";
import "./Cart.css";

const Cart = () => {
  usePageTitle("Ashion - Cart");
  let { cartItems } = useCartContext();
  return (
    <div className="Cart">
      <Navbar />
      <PageTracks namePage="Shopping cart" />

      {cartItems.length === 0 ? (
        <EmptyText
          icon={<FiShoppingBag />}
          title="Your cart is empty"
          text="Add something you like and it will wait for you here."
        />
      ) : (
        <>
          <div className="cart-layout">
            <CartSection />
            <CartFinally />
          </div>
          <InstagramSection />
        </>
      )}
      <Footer />
    </div>
  );
};

export default Cart;
