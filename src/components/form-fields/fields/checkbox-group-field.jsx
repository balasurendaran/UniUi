import React from "react";
import { Checkbox } from "antd";
import {
  normalizeArrayValue,
  normalizeOptions,
} from "components/form-fields/form-helpers";

const CheckboxGroupField = ({
  value,
  onChange,
  options,
  className = "",
  disabled,
  readOnly,
}) => {
  const normalizedOptions = normalizeOptions(options);
  const normalizedValue =
    value === undefined ? [] : normalizeArrayValue(value);

  return (
    <Checkbox.Group
      options={normalizedOptions}
      value={normalizedValue}
      onChange={onChange}
      disabled={disabled || readOnly}
      className={["uni-checkbox-group", className].filter(Boolean).join(" ")}
    />
  );
};

export default CheckboxGroupField;
