import React, { useId, useState } from "react";
import { Rate } from "antd";
import "components/shared/untitled-controls.css";

/**
 * Untitled UI-inspired Rating control built on Ant Design Rate.
 */
const UniUiRating = ({
  id,
  label,
  hint,
  error,
  required = false,
  value,
  defaultValue = 0,
  onChange,
  count = 5,
  allowHalf = false,
  allowClear = true,
  showValue = false,
  className = "",
  rateClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const controlId = id || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const handleChange = (next) => {
    if (!isControlled) setInternalValue(next);
    if (onChange) onChange(next);
  };

  return (
    <div className={["uni-field", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="uni-field__label" htmlFor={controlId}>
          <span>{label}</span>
          {required && <span className="uni-field__required">*</span>}
        </label>
      )}
      <div className="uni-rating__row">
        <Rate
          id={controlId}
          count={count}
          allowHalf={allowHalf}
          allowClear={allowClear}
          value={currentValue}
          onChange={handleChange}
          className={rateClassName}
          {...props}
        />
        {showValue && (
          <span className="uni-rating__value">
            {currentValue ?? 0} / {count}
          </span>
        )}
      </div>
      {hint && !errorMessage && <p className="uni-field__hint">{hint}</p>}
      {errorMessage && (
        <p className="uni-field__error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default UniUiRating;
