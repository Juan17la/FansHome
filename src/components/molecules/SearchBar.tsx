import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  suggestions?: string[];
  className?: string;
}

export function SearchBar({
  placeholder = "Search stories, authors, or tags...",
  value: controlledValue,
  onChange,
  onSearch,
  suggestions = [],
  className = "",
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const value = controlledValue ?? internalValue;

  const filtered = suggestions.filter((s) =>
    s.toLowerCase().includes(value.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (val: string) => {
    onChange?.(val);
    if (controlledValue === undefined) setInternalValue(val);
    setShowSuggestions(true);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const term = selectedIndex >= 0 ? filtered[selectedIndex] : value;
      onSearch?.(term);
      setShowSuggestions(false);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const handleClear = () => {
    onChange?.("");
    if (controlledValue === undefined) setInternalValue("");
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full bg-surface border border-border rounded-xl pl-10 pr-10 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
        />
        {value && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {showSuggestions && filtered.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-surface-elevated border border-border rounded-xl shadow-elevated overflow-hidden">
          {filtered.map((suggestion, index) => (
            <button
              key={suggestion}
              onClick={() => {
                onChange?.(suggestion);
                if (controlledValue === undefined) setInternalValue(suggestion);
                onSearch?.(suggestion);
                setShowSuggestions(false);
              }}
              className={`w-full px-4 py-2.5 text-left text-sm transition-colors
                ${index === selectedIndex ? "bg-primary/20 text-primary" : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
