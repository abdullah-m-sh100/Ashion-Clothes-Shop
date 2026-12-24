import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import CartProvider from "./Contexts/cartContext/CartProvider.jsx";
import WishlistProvider from "./Contexts/wishlistContext/wishlistProvider.jsx";

// A tab left open during a deploy asks for page files that no longer exist.
// Reload once to get the new version; the time check prevents a reload loop.
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("reloaded_at"));
  if (Date.now() - last < 30_000) return;
  sessionStorage.setItem("reloaded_at", Date.now());
  window.location.reload();
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
