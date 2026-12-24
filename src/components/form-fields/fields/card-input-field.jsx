import React from "react";
import UniUiCardInput from "components/card-input";

const CardInputField = ({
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
  <UniUiCardInput
    id={name}
    name={name}
    size={size}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    status={error ? "error" : undefined}
    disabled={disabled}
    readOnly={readOnly}
    className={className}
  />
);

export default CardInputField;
