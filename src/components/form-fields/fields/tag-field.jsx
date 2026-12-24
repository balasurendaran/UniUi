import React from "react";
import UniUiTagInput from "components/tag-input";
import { normalizeArrayValue } from "components/form-fields/form-helpers";

const TagField = ({
  value,
  onChange,
  placeholder,
  options,
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => {
  const normalizedValue =
    value === undefined ? undefined : normalizeArrayValue(value);

  return (
    <UniUiTagInput
      id={name}
      name={name}
      size={size}
      value={normalizedValue}
      onChange={onChange}
      options={options}
      placeholder={placeholder || "Add tags…"}
      status={error ? "error" : undefined}
      disabled={disabled || readOnly}
      className={className}
    />
  );
};

export default TagField;
