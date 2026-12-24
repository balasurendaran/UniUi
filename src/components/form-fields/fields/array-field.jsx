import React from "react";
import UniUiTagInput from "components/tag-input";
import { normalizeArrayValue } from "components/form-fields/form-helpers";

const ArrayField = ({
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

export default ArrayField;
