"use client";

import { useId } from "react";
import Select, { type MultiValue, type StylesConfig } from "react-select";
import { Check, X } from "lucide-react";

interface MultiSelectOption {
  label: string;
  value: string;
}

interface MultiSelectDropdownProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  isDisabled?: boolean;
}

const styles: StylesConfig<MultiSelectOption, true> = {
  control: (base, { isFocused }) => ({
    ...base,
    minHeight: 48,
    borderRadius: 12,
    borderColor: isFocused ? "#10b981" : "#e2e8f0",
    boxShadow: isFocused ? "0 0 0 4px rgba(16,185,129,.15)" : "none",
    cursor: "pointer",
    "&:hover": { borderColor: "#10b981" },
  }),
  valueContainer: (base) => ({ ...base, padding: "2px 14px" }),
  placeholder: (base) => ({ ...base, color: "#94a3b8", fontSize: 14 }),
  input: (base) => ({ ...base, fontSize: 14 }),
  indicatorSeparator: () => ({ display: "none" }),
  menu: (base) => ({
    ...base,
    zIndex: 20,
    overflow: "hidden",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
    boxShadow: "0 12px 32px rgba(15,23,42,.12)",
  }),
  menuList: (base) => ({ ...base, padding: 6 }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: 14,
    cursor: "pointer",
    color: isSelected ? "#065f46" : "#334155",
    fontWeight: isSelected ? 600 : 400,
    backgroundColor: isFocused ? "#f1f5f9" : isSelected ? "#ecfdf5" : "transparent",
    "&:active": { backgroundColor: "#d1fae5" },
  }),
};

export default function MultiSelectDropdown({
  options,
  value,
  onChange,
  placeholder = "Select options...",
  isDisabled = false,
}: MultiSelectDropdownProps) {
  const instanceId = useId();

  const selectedOptions = value.flatMap(
    (v) => options.find((o) => o.value === v) ?? [],
  );

  const handleChange = (selected: MultiValue<MultiSelectOption>) => {
    onChange(selected.map((o) => o.value));
  };

  return (
    <div>
      <Select<MultiSelectOption, true>
        instanceId={instanceId}
        isMulti
        options={options}
        value={selectedOptions}
        onChange={handleChange}
        placeholder={placeholder}
        isDisabled={isDisabled}
        styles={styles}
        closeMenuOnSelect={false}
        hideSelectedOptions={false}
        controlShouldRenderValue={false}
        backspaceRemovesValue={false}
        isClearable={false}
        noOptionsMessage={() => "No options found"}
        formatOptionLabel={(option) => (
          <div className="flex items-center justify-between gap-3">
            <span>{option.label}</span>
            {value.includes(option.value) && (
              <Check className="size-4 shrink-0 text-emerald-600" />
            )}
          </div>
        )}
      />

      {selectedOptions.length > 0 && (
        <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">
              {selectedOptions.length} selected
            </span>
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onChange([])}
              className="font-medium text-slate-500 hover:text-red-500 disabled:opacity-50"
            >
              Clear all
            </button>
          </div>

          <ul className="flex flex-wrap gap-2">
            {selectedOptions.map((option) => (
              <li
                key={option.value}
                className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white py-1.5 pl-3 pr-1.5 text-[13px] font-medium text-emerald-800 shadow-sm"
              >
                {option.label}
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onChange(value.filter((v) => v !== option.value))}
                  aria-label={`Remove ${option.label}`}
                  className="rounded-full p-0.5 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-900 disabled:opacity-50"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}