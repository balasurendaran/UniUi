import React from "react";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const SearchField = ({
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
    type="search"
    allowClear
    size={size}
    prefix={<SearchOutlined />}
    value={value ?? ""}
    onChange={onChange}
    placeholder={placeholder || "Search…"}
    status={error ? "error" : undefined}
    disabled={disabled}
    readOnly={readOnly}
    className={className}
  />
);

export default SearchField;
