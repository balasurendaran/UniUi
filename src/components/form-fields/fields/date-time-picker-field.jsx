import React from "react";
import { DatePicker } from "antd";

const DateTimePickerField = ({
  value,
  onChange,
  placeholder,
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => (
  <DatePicker
    id={name}
    showTime
    size={size}
    value={value}
    onChange={onChange}
    placeholder={placeholder || "Pick date and time"}
    status={error ? "error" : undefined}
    disabled={disabled || readOnly}
    className={["field-group-col__input--full", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export default DateTimePickerField;
