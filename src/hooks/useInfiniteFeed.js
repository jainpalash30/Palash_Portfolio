import { useEffect, useMemo, useRef, useState } from "react";

const chunkFeed = (seed, loops) => {
  const generated = [];
  for (let i = 0; i < loops; i += 1) {
    seed.forEach((item, idx) => {
      generated.push({
        id: `${i}-${idx}`,
        title: `Build Log ${i * seed.length + idx + 1}`,
        text: item
      });
    });
  }
  return generated;
};

export default function useInfiniteFeed(seed) {
  const data = useMemo(() => chunkFeed(seed, 20), [seed]);
  const [items, setItems] = useState(data.slice(0, 6));
  const [cursor, setCursor] = useState(6);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setItems((prev) => {
          const next = data.slice(cursor, cursor + 3);
          if (!next.length) return prev;
          return [...prev, ...next];
        });
        setCursor((prev) => prev + 3);
      },
      { rootMargin: "200px 0px 200px 0px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [cursor, data]);

  return { items, sentinelRef };
}
