import React, { useId } from "react";
import { Input } from "antd";
import "components/shared/untitled-controls.css";

const sanitizeIpValue = (raw) => String(raw ?? "").replace(/\s+/g, "");

/**
 * IP Address input supporting IPv4, IPv6, or both.
 */
const UniUiIpAddress = ({
  id,
  name,
  label,
  hint,
  error,
  required = false,
  version = "v4",
  value,
  defaultValue,
  onChange,
  placeholder,
  size = "middle",
  status,
  disabled,
  readOnly,
  className = "",
  inputClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  const badgeLabel =
    version === "v6" ? "IPv6" : version === "both" ? "IP" : "IPv4";
  const resolvedPlaceholder =
    placeholder ||
    (version === "v6"
      ? "2001:0db8:85a3::8a2e:0370:7334"
      : version === "both"
      ? "192.168.1.1 or 2001:db8::1"
      : "192.168.1.1");

  const handleChange = (event) => {
    const cleaned = sanitizeIpValue(event?.target?.value);
    if (onChange) {
      onChange(cleaned);
    }
  };

  return (
    <div className={["uni-field", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="uni-field__label" htmlFor={inputId}>
          <span>{label}</span>
          {required && <span className="uni-field__required">*</span>}
        </label>
      )}
      <Input
        id={inputId}
        name={name}
        type="text"
        inputMode={version === "v4" ? "decimal" : "text"}
        size={size}
        addonBefore={<span className="uni-ip__badge">{badgeLabel}</span>}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        placeholder={resolvedPlaceholder}
        status={errorMessage ? "error" : status}
        aria-invalid={Boolean(errorMessage)}
        disabled={disabled}
        readOnly={readOnly}
        autoComplete="off"
        spellCheck={false}
        className={["uni-field__control", "uni-input-mono", inputClassName]
          .filter(Boolean)
          .join(" ")}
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

export default UniUiIpAddress;
