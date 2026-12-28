import { useEffect } from "react";

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Tech Blog` : "Tech Blog";
  }, [title]);
};

export default usePageTitle;
