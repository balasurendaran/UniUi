import React from "react";
import UniUiSelect from "components/select";
import { normalizeArrayValue } from "components/form-fields/form-helpers";

const SelectField = ({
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
  mode,
}) => {
  const normalizedValue =
    mode === "multiple" && value !== undefined
      ? normalizeArrayValue(value)
      : value;

  return (
    <UniUiSelect
      id={name}
      name={name}
      mode={mode}
      size={size}
      value={normalizedValue}
      onChange={onChange}
      options={options}
      placeholder={
        placeholder ||
        (mode === "multiple" ? "Select multiple options" : "Select an option")
      }
      status={error ? "error" : undefined}
      disabled={disabled || readOnly}
      className={className}
    />
  );
};

export default SelectField;
