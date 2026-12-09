import { useEffect, useRef, useState } from 'react';

// Whether the element's text is cut off (e.g. by `truncate`), updated when
// its size or `text` changes
export const useIsTruncated = <T extends HTMLElement>(text: string) => {
  const ref = useRef<T>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const check = () =>
      setIsTruncated(element.scrollWidth > element.clientWidth);
    const observer = new ResizeObserver(check);
    observer.observe(element);

    return () => observer.disconnect();
  }, [text]);

  return { ref, isTruncated };
};
