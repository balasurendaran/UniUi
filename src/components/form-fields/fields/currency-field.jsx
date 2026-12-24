import React from "react";
import { InputNumber } from "antd";
import { toNumericValue } from "components/form-fields/form-helpers";

const CurrencyField = ({
  value,
  onChange,
  placeholder,
  currency = "$",
  min,
  max,
  step = 0.01,
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => (
  <InputNumber
    id={name}
    name={name}
    size={size}
    addonBefore={currency}
    value={toNumericValue(value)}
    onChange={onChange}
    min={min}
    max={max}
    step={step}
    precision={2}
    formatter={(val) =>
      val !== undefined && val !== null && val !== ""
        ? `${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : ""
    }
    parser={(val) => (val ? val.replace(/,/g, "") : "")}
    placeholder={placeholder || "0.00"}
    status={error ? "error" : undefined}
    disabled={disabled}
    readOnly={readOnly}
    className={["field-group-col__input--full", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export default CurrencyField;
