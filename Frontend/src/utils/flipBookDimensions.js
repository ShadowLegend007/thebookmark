const PAGE_ASPECT_RATIO = 420 / 600;
export const MOBILE_BREAKPOINT = 768;

export function isMobileViewport(width) {
  return width < MOBILE_BREAKPOINT;
}

export function computeFlipBookPageSize(containerWidth, containerHeight, options = {}) {
  const { isPortrait = false, isMobile = false } = options;
  const padding = isMobile ? 4 : 8;
  const availW = Math.max(0, containerWidth - padding);
  const availH = Math.max(0, containerHeight - padding);

  if (availW <= 0 || availH <= 0) {
    return { pageWidth: 280, pageHeight: 400, isSinglePageLayout: true };
  }

  const isSinglePageLayout = isMobile || isPortrait;
  const spreadFactor = isSinglePageLayout ? 1 : 2;

  const maxPageWidth = (availW * 0.98) / spreadFactor;
  const maxPageHeight = availH * 0.98;

  let pageWidth = maxPageWidth;
  let pageHeight = pageWidth / PAGE_ASPECT_RATIO;

  if (pageHeight > maxPageHeight) {
    pageHeight = maxPageHeight;
    pageWidth = pageHeight * PAGE_ASPECT_RATIO;
  }

  const minWidth = isMobile ? 220 : 160;
  pageWidth = Math.max(minWidth, Math.min(pageWidth, 420));
  pageHeight = pageWidth / PAGE_ASPECT_RATIO;

  if (pageHeight > maxPageHeight) {
    pageHeight = maxPageHeight;
    pageWidth = pageHeight * PAGE_ASPECT_RATIO;
  }

  return {
    pageWidth: Math.round(pageWidth),
    pageHeight: Math.round(pageHeight),
    isSinglePageLayout,
  };
}

export function getFlipBookTranslateX(currentPage, totalPages, pageWidth, isSinglePageLayout) {
  if (isSinglePageLayout) return 0;
  if (currentPage === 0) return -pageWidth / 2;
  if (currentPage >= totalPages - 1) return pageWidth / 2;
  return 0;
}

export function getBookContainerWidth(pageWidth, isSinglePageLayout) {
  return isSinglePageLayout ? pageWidth : pageWidth * 2;
}
