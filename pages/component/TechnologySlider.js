"use client";

import { useState, useEffect } from "react";
import React from "react";

const AUTO_SCROLL_DELAY = 7000;

export default function TechnologySlider({ children }) {
  const items = React.Children.toArray(children);

  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10); // default desktop

  // Handle responsive items per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(3); 
      } else {
        setItemsPerPage(10); 
      }
    };

    handleResize(); // initial check
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (items.length === 0) return null;

  // Create pages dynamically
  const pages = [];
  for (let i = 0; i < items.length; i += itemsPerPage) {
    pages.push(items.slice(i, i + itemsPerPage));
  }

  const maxPage = pages.length - 1;

  // Reset page when layout changes
  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  // Auto scroll
  useEffect(() => {
    if (maxPage <= 0) return;

    const interval = setInterval(() => {
      setPage((prev) => (prev === maxPage ? 0 : prev + 1));
    }, AUTO_SCROLL_DELAY);

    return () => clearInterval(interval);
  }, [maxPage]);

  return (
    <div className="technology-wrapper">
      <button
        className="tech-arrow tech-prev"
        onClick={() => setPage((p) => Math.max(p - 1, 0))}
        disabled={page === 0}
      >
        ❮
      </button>

      <div className="technology-viewport">
        <div
          className="technology-slider"
          style={{
            transform: `translateX(-${page * 100}%)`,
          }}
        >
          {pages.map((pageItems, index) => (
            <div className="technology-page" key={index}>
              {pageItems}
            </div>
          ))}
        </div>
      </div>

      <button
        className="tech-arrow tech-next"
        onClick={() => setPage((p) => Math.min(p + 1, maxPage))}
        disabled={page === maxPage}
      >
        ❯
      </button>
    </div>
  );
}
