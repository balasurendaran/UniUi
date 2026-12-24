import React from "react";
import UniUiIpAddress from "components/ip-address";

const IpAddressField = ({
  value,
  onChange,
  placeholder,
  version = "v4",
  size = "small",
  error,
  className = "",
  disabled,
  readOnly,
  name,
}) => (
  <UniUiIpAddress
    id={name}
    name={name}
    version={version}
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

export default IpAddressField;
