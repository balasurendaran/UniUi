import React from "react";
import { Input } from "antd";

const UrlField = ({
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
  <Input
    id={name}
    name={name}
    type="url"
    size={size}
    value={value ?? ""}
    onChange={onChange}
    placeholder={placeholder || "https://example.com"}
    status={error ? "error" : undefined}
    disabled={disabled}
    readOnly={readOnly}
    className={className}
  />
);

export default UrlField;
