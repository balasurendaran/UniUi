import React from "react";
import { Input } from "antd";

const SlugField = ({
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
    type="text"
    size={size}
    value={value ?? ""}
    onChange={onChange}
    placeholder={placeholder || "my-slug"}
    status={error ? "error" : undefined}
    disabled={disabled}
    readOnly={readOnly}
    className={["field-group-col__input--slug", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export default SlugField;
