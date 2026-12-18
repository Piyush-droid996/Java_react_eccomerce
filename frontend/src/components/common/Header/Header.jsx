import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../../context/AuthContext";
import { useCart } from "../../../context/CartContext";
import "./Header.css";

function Header() {
  const { isAuthenticated, logout, role } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams(searchParams);
    const formData = new FormData(event.currentTarget);
    const searchTerm = String(formData.get("keyword") || "").trim();

    if (searchTerm) {
      params.set("keyword", searchTerm);
    } else {
      params.delete("keyword");
    }

    params.delete("page");
    const query = params.toString();
    navigate({ pathname: "/", search: query ? `?${query}` : "" });
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-light bg-white sticky-top site-header"
      aria-label="Primary navigation"
    >
      <div className="container">
        <Link className="navbar-brand site-brand" to="/" aria-label="EazyStore home">
          <span className="site-brand-mark" aria-hidden="true">E</span>
          <span>Eazy<span className="site-brand-accent">Store</span></span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-controls="navbar"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav mx-auto site-nav-links">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

            {isAuthenticated && (
              <li className="nav-item">
                <Link className="nav-link" to="/orders">
                  Orders
                </Link>
              </li>
            )}

            {role === "ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  Admin Dashboard
                </Link>
              </li>
            )}
          </ul>

          <form
            className="site-search"
            key={searchParams.toString()}
            onSubmit={handleSearch}
          >
            <input
              className="form-control"
              name="keyword"
              type="search"
              placeholder="Search the catalog"
              aria-label="Search products"
              defaultValue={searchParams.get("keyword") || ""}
            />

            <button type="submit" className="btn btn-primary" aria-label="Search">
              <FaSearch aria-hidden="true" />
            </button>
          </form>

          <Link
            className="btn btn-outline-primary site-cart-link"
            to="/cart"
            aria-label={`Cart, ${cartCount} items`}
          >
            <FaShoppingCart aria-hidden="true" />
            <span>Cart</span>
            <span className="site-cart-count" aria-hidden="true">{cartCount}</span>
          </Link>

          {!isAuthenticated ? (
            <>
              <Link className="btn btn-link site-register-link" to="/register">
                Register
              </Link>

              <Link className="btn btn-primary site-login-link" to="/login">
                <FaUser aria-hidden="true" /> Login
              </Link>
            </>
          ) : (
            <button className="btn btn-outline-secondary site-login-link" type="button" onClick={handleLogout}>
              <FaSignOutAlt aria-hidden="true" /> Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
