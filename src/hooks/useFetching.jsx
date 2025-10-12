import { useState } from "react";
import { useParams } from "react-router";

export default function useFetching(url) {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState(null);

  const fetchProductDetails = async () => {
    if (isNaN(id)) {
      setIsError(true);
      setIsLoading(false);
      return;
    }
    try {
      const response = await fetch(`${url}${id}`);
      if (!response.ok) throw new Error("invalid response");
      const data = await response.json();
      setData(data);
      setIsLoading(false);
      setIsError(false);
    } catch (e) {
      console.error(e);
      setIsError(true);
    }
  };

  return {
    fetchProductDetails,
    isLoading,
    isError,
    data,
    id,
  };
}
