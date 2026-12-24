import React, { useId } from "react";
import { Input } from "antd";
import { CreditCardOutlined } from "@ant-design/icons";
import "components/shared/untitled-controls.css";

const detectCardNetwork = (digits) => {
  if (/^4/.test(digits)) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "MC";
  if (/^3[47]/.test(digits)) return "AMEX";
  if (/^(6011|65|64[4-9])/.test(digits)) return "DISC";
  if (/^(60|6521|6522|81|82|508)/.test(digits)) return "RuPay";
  return "";
};

const formatCardNumber = (raw) => {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (/^3[47]/.test(digits)) {
    const trimmed = digits.slice(0, 15);
    return trimmed.replace(/(\d{4})(\d{0,6})(\d{0,5})/, (_, a, b, c) =>
      [a, b, c].filter(Boolean).join(" ")
    );
  }
  const trimmed = digits.slice(0, 16);
  return trimmed.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
};

/**
 * Untitled UI-inspired ATM / Payment Card input with auto-formatting and network badge.
 */
const UniUiCardInput = ({
  id,
  name,
  label,
  hint,
  error,
  required = false,
  value,
  defaultValue,
  onChange,
  placeholder = "1234 5678 9012 3456",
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

  const formattedValue =
    value !== undefined ? formatCardNumber(value) : undefined;
  const formattedDefault =
    defaultValue !== undefined ? formatCardNumber(defaultValue) : undefined;
  const digits = String(formattedValue ?? formattedDefault ?? "").replace(
    /\D/g,
    ""
  );
  const network = detectCardNetwork(digits);

  const handleChange = (event) => {
    const formatted = formatCardNumber(event?.target?.value);
    if (onChange) {
      onChange(formatted);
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
        inputMode="numeric"
        autoComplete="cc-number"
        maxLength={19}
        size={size}
        prefix={<CreditCardOutlined className="uni-card-input__icon" />}
        suffix={
          network ? <span className="uni-card-input__badge">{network}</span> : null
        }
        value={formattedValue}
        defaultValue={formattedDefault}
        onChange={handleChange}
        placeholder={placeholder}
        status={errorMessage ? "error" : status}
        aria-invalid={Boolean(errorMessage)}
        disabled={disabled}
        readOnly={readOnly}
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

export default UniUiCardInput;
