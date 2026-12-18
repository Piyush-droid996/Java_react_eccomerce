import { useSearchParams } from "react-router-dom";
import Hero from "../../components/home/Hero/Hero";
import CategorySection from "../../components/home/CategorySection/CategorySection";
import FeaturedProducts from "../../components/home/FeaturedProducts/FeaturedProducts";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  const categoryId = searchParams.get("categoryId") || "";

  function handleCategorySelect(nextCategoryId) {
    const params = new URLSearchParams(searchParams);

    if (!nextCategoryId || categoryId === String(nextCategoryId)) {
      params.delete("categoryId");
    } else {
      params.set("categoryId", String(nextCategoryId));
    }

    params.delete("page");
    setSearchParams(params);
  }

  return (
    <>
      <Hero />
      <CategorySection
        selectedCategoryId={categoryId}
        onCategorySelect={handleCategorySelect}
      />
      <FeaturedProducts
        key={JSON.stringify([keyword, categoryId])}
        keyword={keyword}
        categoryId={categoryId}
      />
    </>
  );
}

export default Home;
