import { useState, useRef, useEffect, useCallback } from "react";
import {
  computeFlipBookPageSize,
  getFlipBookTranslateX,
  getBookContainerWidth,
  isMobileViewport,
} from "../utils/flipBookDimensions";

export function useFlipBookLayout(totalPages) {
  const [currentPage, setCurrentPage] = useState(0);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [isPortrait, setIsPortrait] = useState(() =>
    isMobileViewport(typeof window !== "undefined" ? window.innerWidth : 1024)
  );
  const [isFlipping, setIsFlipping] = useState(false);

  const bookRef = useRef(null);
  const containerRef = useRef(null);

  const isMobile = isMobileViewport(containerSize.width || window.innerWidth);

  const { pageWidth, pageHeight, isSinglePageLayout } = computeFlipBookPageSize(
    containerSize.width,
    containerSize.height,
    { isPortrait, isMobile }
  );

  const translateX = getFlipBookTranslateX(
    currentPage,
    totalPages,
    pageWidth,
    isSinglePageLayout
  );
  const bookContainerWidth = getBookContainerWidth(pageWidth, isSinglePageLayout);

  const updateSize = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    setContainerSize({ width: el.clientWidth, height: el.clientHeight });
  }, []);

  useEffect(() => {
    updateSize();

    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(updateSize);
    });
    observer.observe(el);

    const handleResize = () => requestAnimationFrame(updateSize);
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [updateSize]);

  useEffect(() => {
    const flipBook = bookRef.current?.pageFlip?.();
    if (flipBook && containerSize.width > 0) {
      requestAnimationFrame(() => flipBook.update());
    }
  }, [pageWidth, pageHeight, isPortrait, containerSize.width]);

  const handleOrientationChange = useCallback((e) => {
    setIsPortrait(e.data === "portrait");
    requestAnimationFrame(updateSize);
  }, [updateSize]);

  const handleInit = useCallback((e) => {
    setIsPortrait(e.data?.mode === "portrait");
    requestAnimationFrame(updateSize);
  }, [updateSize]);

  const handleFlip = useCallback((e) => {
    setCurrentPage(e.data);
  }, []);

  const handleChangeState = useCallback((e) => {
    setIsFlipping(e.data === "flipping");
  }, []);

  return {
    bookRef,
    containerRef,
    currentPage,
    pageWidth,
    pageHeight,
    translateX,
    bookContainerWidth,
    isSinglePageLayout,
    isMobile,
    isFlipping,
    handleFlip,
    handleOrientationChange,
    handleInit,
    handleChangeState,
    isReady: containerSize.width > 0 && containerSize.height > 0,
  };
}
