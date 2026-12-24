import React, { useId, useMemo } from "react";
import { Select } from "antd";
import "components/shared/untitled-controls.css";

const defaultFilterOption = (input, option) => {
  const query = input.trim().toLowerCase();
  if (!query) return true;
  const label = String(option?.label ?? "").toLowerCase();
  const value = String(option?.value ?? "").toLowerCase();
  return label.includes(query) || value.includes(query);
};

/**
 * Untitled UI-inspired Select / Combobox wrapper built on Ant Design Select.
 */
const UniUiSelect = ({
  id,
  name,
  label,
  hint,
  error,
  required = false,
  options = [],
  placeholder = "Select an option",
  showSearch = true,
  allowClear = true,
  filterOption = defaultFilterOption,
  mode,
  size = "middle",
  status,
  className = "",
  selectClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  const normalizedOptions = useMemo(
    () =>
      (Array.isArray(options) ? options : []).map((opt) => ({
        ...opt,
        value: opt.value !== undefined ? opt.value : opt.key,
        label: opt.label !== undefined ? opt.label : String(opt.value ?? opt.key ?? ""),
      })),
    [options]
  );

  return (
    <div className={["uni-field", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="uni-field__label" htmlFor={inputId}>
          <span>{label}</span>
          {required && <span className="uni-field__required">*</span>}
        </label>
      )}
      <Select
        id={inputId}
        mode={mode}
        size={size}
        showSearch={showSearch}
        allowClear={allowClear}
        placeholder={placeholder}
        options={normalizedOptions}
        filterOption={showSearch ? filterOption : false}
        status={errorMessage ? "error" : status}
        aria-invalid={Boolean(errorMessage)}
        className={["uni-field__control", selectClassName].filter(Boolean).join(" ")}
        {...props}
      />
      {hint && !errorMessage && <p className="uni-field__hint">{hint}</p>}
      {errorMessage && (
        <p className="uni-field__error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default UniUiSelect;
