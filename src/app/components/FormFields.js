"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getInputClass, labelBase, labelFloated, errorText } from "./formStyles";

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className={errorText} role="alert">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {message}
    </p>
  );
}

export function FloatingInput({
  id,
  label,
  required,
  value,
  onChange,
  onBlur,
  type = "text",
  placeholder = " ",
  error,
  inputRef,
  className = "",
  ...rest
}) {
  return (
    <div className={`relative ${className}`}>
      <input
        ref={inputRef}
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={error ? "true" : undefined}
        className={getInputClass(!!error)}
        {...rest}
      />
      <label htmlFor={id} className={labelBase}>
        {label}
        {required && <span className="ml-0.5 text-[#cb1c1e]">*</span>}
      </label>
      <FieldError message={error} />
    </div>
  );
}

export function FloatingSelect({
  id,
  label,
  required,
  value,
  onChange,
  error,
  inputRef,
  options = [],
  placeholder = "Select...",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const fallbackRef = useRef(null);
  const triggerRef = inputRef || fallbackRef;

  const floated = value !== "" && value != null;
  const selectedOption = options.find((o) => o.value === value);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    function updatePosition() {
      const r = triggerRef.current.getBoundingClientRect();
      setPos({ top: r.bottom + 8, left: r.left, width: r.width });
    }
    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, triggerRef]);

  useEffect(() => {
    if (!open) return;
    function onDocMouseDown(e) {
      if (wrapRef.current?.contains(e.target)) return;
      if (listRef.current?.contains(e.target)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [open]);

  function selectValue(val) {
    onChange({ target: { value: val } });
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onKeyDown(e) {
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        setOpen(true);
        const currentIndex = options.findIndex((o) => o.value === value);
        setHighlighted(currentIndex >= 0 ? currentIndex : 0);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((h) => Math.min(options.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlighted >= 0 && options[highlighted]) selectValue(options[highlighted].value);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div className={`relative ${className}`} ref={wrapRef}>
      <button
        type="button"
        ref={triggerRef}
        id={id}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={error ? "true" : undefined}
        className={`${getInputClass(!!error)} peer flex w-full cursor-pointer items-center justify-between pr-10 text-left`}
      >
        <span className={selectedOption ? "text-[#111827]" : "text-transparent"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
      </button>
      <label htmlFor={id} className={floated ? labelFloated : labelBase}>
        {label}
        {required && <span className="ml-0.5 text-[#cb1c1e]">*</span>}
      </label>
      <div className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <FieldError message={error} />

      {open && typeof document !== "undefined" && createPortal(
        <ul
          ref={listRef}
          role="listbox"
          style={{ position: "fixed", top: pos.top, left: pos.left, width: pos.width }}
          className="shadow-premium-lg animate-scale-in z-[100] max-h-64 overflow-auto rounded-xl border border-[#E5E7EB] bg-white p-1.5"
        >
          {options.map((opt, i) => {
            const selected = opt.value === value;
            const isHighlighted = i === highlighted;
            return (
              <li
                key={opt.value ?? i}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setHighlighted(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => selectValue(opt.value)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors duration-100 ${
                  selected
                    ? "bg-[#fef2f2] font-medium text-[#cb1c1e]"
                    : isHighlighted
                      ? "bg-[#F8FAFC] text-[#111827]"
                      : "text-[#111827]"
                }`}
              >
                {opt.label}
                {selected && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
                    <path d="M5 12l5 5 9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>,
        document.body
      )}
    </div>
  );
}

export function FloatingTextarea({
  id,
  label,
  required,
  value,
  onChange,
  rows = 4,
  placeholder = " ",
  error,
  inputRef,
  className = "",
}) {
  return (
    <div className={`relative ${className}`}>
      <textarea
        ref={inputRef}
        id={id}
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={error ? "true" : undefined}
        className={`${getInputClass(!!error)} min-h-[5.5rem] resize-none`}
      />
      <label htmlFor={id} className={labelBase}>
        {label}
        {required && <span className="ml-0.5 text-[#cb1c1e]">*</span>}
      </label>
      <FieldError message={error} />
    </div>
  );
}

export function StaticLabel({ children, required }) {
  return (
    <p className="mb-2 text-sm font-medium text-[#111827]">
      {children}
      {required && <span className="ml-0.5 text-[#cb1c1e]">*</span>}
    </p>
  );
}

export function HelperText({ children }) {
  return <p className="mb-3 text-xs leading-relaxed text-[#6B7280] sm:text-sm">{children}</p>;
}
