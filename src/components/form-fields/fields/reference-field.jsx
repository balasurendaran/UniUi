import React from "react";
import { Input, Select } from "antd";
import { normalizeOptions } from "components/form-fields/form-helpers";

const ReferenceField = ({
  value,
  onChange,
  placeholder,
  options,
  to,
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => {
  const normalizedOptions = normalizeOptions(options);
  const resolvedPlaceholder =
    placeholder || (to ? `Reference → ${to}` : "Select or enter reference");

  if (normalizedOptions.length > 0) {
    return (
      <Select
        id={name}
        size={size}
        value={value}
        onChange={onChange}
        options={normalizedOptions}
        placeholder={resolvedPlaceholder}
        allowClear
        showSearch
        status={error ? "error" : undefined}
        disabled={disabled || readOnly}
        className={["field-group-col__input--reference", className]
          .filter(Boolean)
          .join(" ")}
        style={{ width: "100%" }}
      />
    );
  }

  return (
    <Input
      id={name}
      name={name}
      type="text"
      size={size}
      value={value ?? ""}
      onChange={onChange}
      placeholder={resolvedPlaceholder}
      addonAfter={to || undefined}
      status={error ? "error" : undefined}
      disabled={disabled}
      readOnly={readOnly}
      className={["field-group-col__input--reference", className]
        .filter(Boolean)
        .join(" ")}
    />
  );
};

export default ReferenceField;
