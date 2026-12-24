import React, { useId, useMemo } from "react";
import { Select, Tag } from "antd";
import "components/shared/untitled-controls.css";

const defaultTagRender = ({ label, closable, onClose }) => {
  const onPreventMouseDown = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  return (
    <Tag
      className="uni-tag-chip"
      closable={closable}
      onClose={onClose}
      onMouseDown={onPreventMouseDown}
    >
      {label}
    </Tag>
  );
};

/**
 * Untitled UI-inspired Tag / Multi-select input built on Ant Design Select (tags mode) and Tag.
 */
const UniUiTagInput = ({
  id,
  name,
  label,
  hint,
  error,
  required = false,
  options = [],
  placeholder = "Add tags…",
  tokenSeparators = [","],
  allowClear = true,
  size = "middle",
  status,
  tagRender = defaultTagRender,
  className = "",
  selectClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  const normalizedOptions = useMemo(
    () =>
      (Array.isArray(options) ? options : []).map((opt) =>
        typeof opt === "string"
          ? { value: opt, label: opt }
          : {
              ...opt,
              value: opt.value !== undefined ? opt.value : opt.key,
              label: opt.label !== undefined ? opt.label : String(opt.value ?? opt.key ?? ""),
            }
      ),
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
        mode="tags"
        size={size}
        allowClear={allowClear}
        placeholder={placeholder}
        tokenSeparators={tokenSeparators}
        options={normalizedOptions}
        tagRender={tagRender}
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

export default UniUiTagInput;
