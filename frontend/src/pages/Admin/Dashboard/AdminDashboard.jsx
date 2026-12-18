import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import dashboardService from "../../../services/dashboardService";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [hasError, setHasError] = useState(false);
  const loadDashboard = useCallback(async () => {
    try {
      const response = await dashboardService.getDashboard();
      setDashboard(response.data);
      setHasError(false);
    } catch {
      setHasError(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    dashboardService.getDashboard()
      .then((response) => {
        if (active) {
          setDashboard(response.data);
          setHasError(false);
        }
      })
      .catch(() => {
        if (active) setHasError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (hasError) {
    return (
      <div className="container cart-state" role="alert">
        <h2>Dashboard unavailable</h2>
        <p>We couldn’t load dashboard information. Please try again.</p>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            setHasError(false);
            loadDashboard();
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  if (!dashboard) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  return (
    <div className="container mt-5 admin-dashboard">
      <div className="admin-dashboard-heading">
        <p className="eyebrow">Store operations</p>
        <h1>Admin dashboard</h1>
        <p>Manage the catalog, orders and customer accounts.</p>
      </div>

      {/* Dashboard Statistics */}

      <div className="row mt-4 admin-stat-grid">
        <div className="col-md-4 mb-3">
          <div className="card admin-stat-card p-3">
            <h5>Total Users</h5>
            <h2>{dashboard.totalUsers}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card admin-stat-card p-3">
            <h5>Total Products</h5>
            <h2>{dashboard.totalProducts}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card admin-stat-card p-3">
            <h5>Total Categories</h5>
            <h2>{dashboard.totalCategories}</h2>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card admin-stat-card p-3">
            <h5>Total Orders</h5>
            <h2>{dashboard.totalOrders}</h2>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card admin-stat-card p-3">
            <h5>Total Revenue</h5>
            <h2>₹ {dashboard.totalRevenue}</h2>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}

      <div className="row mt-4 admin-navigation-grid">
        <div className="col-md-4 mb-3">
          <Link to="/admin/products" className="text-decoration-none text-dark">
            <div className="card admin-navigation-card p-4 h-100">
              <h4>Products</h4>
              <p>Manage Products</p>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-3">
          <Link
            to="/admin/categories"
            className="text-decoration-none text-dark"
          >
            <div className="card admin-navigation-card p-4 h-100">
              <h4>Categories</h4>
              <p>Manage Categories</p>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-3">
          <Link to="/admin/orders" className="text-decoration-none text-dark">
            <div className="card admin-navigation-card p-4 h-100">
              <h4>Orders</h4>
              <p>Manage Orders</p>
            </div>
          </Link>
        </div>
        <div className="col-md-6 mt-4">
          <Link to="/admin/users" className="text-decoration-none text-dark">
            <div className="card admin-navigation-card p-4 h-100">
              <h4>Users</h4>
              <p>Manage Users</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
