import { useCallback, useEffect, useRef, useState } from 'react';

interface ScrollableTabsProps<T extends string> {
  items: readonly T[];
  activeItem: T;
  onSelect: (item: T) => void;
  ariaLabel: string;
}

/**
 * Single-row horizontal tab bar with deterministic left/right fade masks
 * that appear only on edges with hidden overflow content.
 */
export function ScrollableTabs<T extends string>({
  items,
  activeItem,
  onSelect,
  ariaLabel,
}: ScrollableTabsProps<T>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [fadeEdges, setFadeEdges] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setFadeEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateEdges();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length, updateEdges]);

  const handleSelect = (item: T, buttonEl: HTMLButtonElement) => {
    onSelect(item);
    buttonEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  };

  const maskImage =
    fadeEdges.left && fadeEdges.right
      ? 'linear-gradient(to right, transparent 0%, black 24px, black calc(100% - 28px), transparent 100%)'
      : fadeEdges.right
        ? 'linear-gradient(to right, black 0%, black calc(100% - 28px), transparent 100%)'
        : fadeEdges.left
          ? 'linear-gradient(to right, transparent 0%, black 24px, black 100%)'
          : undefined;

  return (
    <div
      ref={scrollerRef}
      role="tablist"
      aria-label={ariaLabel}
      onScroll={updateEdges}
      style={maskImage ? { maskImage, WebkitMaskImage: maskImage } : undefined}
      className="tab-scroller flex items-center gap-1 p-1 bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg max-w-full w-fit"
    >
      {items.map((item) => {
        const isActive = activeItem === item;
        return (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={(e) => handleSelect(item, e.currentTarget)}
            className={`relative px-3.5 py-2 text-sm rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer scroll-snap-align-start ${
              isActive
                ? 'bg-[#2563EB] text-white font-semibold shadow-xs border-b-2 border-[#10B981]'
                : 'text-[#334155] font-medium hover:bg-white hover:text-[#0F172A]'
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
