import { useEffect } from "react";

// Sets the browser tab title while the page is open
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};
