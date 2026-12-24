import React from "react";
import { Flex, Input } from "antd";

const UniUiOTP = ({
  value,
  onChange,
  onInput,
  length = 6,
  size = "middle",
  mask,
  formatter = (str) => str.toUpperCase(),
  status,
  error,
  disabled,
  readOnly,
  separator,
  variant,
  className = "",
}) => {
  const errorMessage = typeof error === "string" ? error : error?.message;

  return (
    <Flex gap="middle" align="flex-start" vertical className={className}>
      <Input.OTP
        length={length}
        size={size}
        mask={mask}
        formatter={formatter}
        value={value}
        onChange={onChange}
        onInput={onInput}
        status={errorMessage ? "error" : status}
        disabled={disabled || readOnly}
        separator={separator}
        variant={variant}
      />
    </Flex>
  );
};

export default UniUiOTP;
