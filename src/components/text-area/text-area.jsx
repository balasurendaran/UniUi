import React, { useId } from "react";
import { Input } from "antd";
import "components/shared/untitled-controls.css";

/**
 * Untitled UI-inspired TextArea wrapper built on Ant Design Input.TextArea.
 */
const UniUiTextArea = ({
  id,
  name,
  label,
  hint,
  error,
  required = false,
  placeholder = "Enter a description…",
  rows = 4,
  showCount = false,
  status,
  className = "",
  textAreaClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  return (
    <div className={["uni-field", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="uni-field__label" htmlFor={inputId}>
          <span>{label}</span>
          {required && <span className="uni-field__required">*</span>}
        </label>
      )}
      <Input.TextArea
        id={inputId}
        name={name}
        rows={rows}
        showCount={showCount}
        placeholder={placeholder}
        status={errorMessage ? "error" : status}
        aria-invalid={Boolean(errorMessage)}
        className={["uni-field__control", textAreaClassName].filter(Boolean).join(" ")}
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

export default UniUiTextArea;
