import React from "react";
import { DatePicker } from "antd";

const DateRangeField = ({
  value,
  onChange,
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => (
  <DatePicker.RangePicker
    id={name}
    size={size}
    value={value}
    onChange={onChange}
    status={error ? "error" : undefined}
    disabled={disabled || readOnly}
    className={["field-group-col__input--full", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export default DateRangeField;
