import Header from "../components/common/Header/Header";
import Footer from "../components/common/Footer/Footer";

function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;
