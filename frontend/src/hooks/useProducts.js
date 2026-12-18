import { useCallback, useEffect, useState } from "react";
import { getAllProducts } from "../api/productApi";

const EMPTY_RESULT = {
  requestKey: null,
  products: [],
  totalPages: 0,
  error: null,
};

function useProducts(
  keyword = "",
  page = 0,
  size = 8,
  sortBy = "productId",
  direction = "asc",
  categoryId,
) {
  const requestKey = JSON.stringify([
    keyword,
    page,
    size,
    sortBy,
    direction,
    categoryId,
  ]);
  const [result, setResult] = useState(EMPTY_RESULT);
  const [refreshVersion, setRefreshVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getAllProducts(
      keyword,
      page,
      size,
      sortBy,
      direction,
      categoryId,
      controller.signal,
    )
      .then((response) => {
        if (!controller.signal.aborted) {
          setResult({
            requestKey,
            products: response.data.content,
            totalPages: response.data.totalPages,
            error: null,
          });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({
            requestKey,
            products: [],
            totalPages: 0,
            error: "Products could not be loaded. Please try again.",
          });
        }
      });

    return () => controller.abort();
  }, [
    keyword,
    page,
    size,
    sortBy,
    direction,
    categoryId,
    requestKey,
    refreshVersion,
  ]);

  const refresh = useCallback(() => {
    setResult(EMPTY_RESULT);
    setRefreshVersion((version) => version + 1);
  }, []);
  const isCurrentResult = result.requestKey === requestKey;

  return {
    products: isCurrentResult ? result.products : [],
    totalPages: isCurrentResult ? result.totalPages : 0,
    loading: !isCurrentResult,
    error: isCurrentResult ? result.error : null,
    refresh,
  };
}

export default useProducts;
