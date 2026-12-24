import React from "react";
import { Input, Select } from "antd";
import UniUiTagInput from "components/tag-input";
import { normalizeArrayValue } from "components/form-fields/form-helpers";

const normalizeOptions = (options) =>
  (Array.isArray(options) ? options : []).map((opt) =>
    typeof opt === "string"
      ? { value: opt, label: opt }
      : {
          ...opt,
          value: opt.value !== undefined ? opt.value : opt.key,
          label:
            opt.label !== undefined
              ? opt.label
              : String(opt.value ?? opt.key ?? ""),
        }
  );

export const SlugField = ({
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

export const ReferenceField = ({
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

export const ArrayField = ({
  value,
  onChange,
  placeholder,
  options,
  of,
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => {
  const normalizedValue =
    value === undefined ? undefined : normalizeArrayValue(value);
  const resolvedPlaceholder =
    placeholder || (of ? `Add ${of} items…` : "Add items (comma-separated)…");

  return (
    <UniUiTagInput
      id={name}
      name={name}
      size={size}
      value={normalizedValue}
      onChange={onChange}
      options={options}
      placeholder={resolvedPlaceholder}
      status={error ? "error" : undefined}
      disabled={disabled || readOnly}
      className={className}
    />
  );
};
