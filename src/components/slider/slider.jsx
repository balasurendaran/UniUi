import React, { useId, useState } from "react";
import { Slider } from "antd";
import "components/shared/untitled-controls.css";

/**
 * Untitled UI-inspired Slider / Range Slider wrapper built on Ant Design Slider.
 */
const UniUiSlider = ({
  id,
  label,
  hint,
  error,
  required = false,
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  range = false,
  showValue = true,
  formatValue,
  className = "",
  sliderClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const controlId = id || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(
    defaultValue !== undefined ? defaultValue : range ? [min, max] : min
  );

  const currentValue = isControlled ? value : internalValue;

  const handleChange = (next) => {
    if (!isControlled) setInternalValue(next);
    if (onChange) onChange(next);
  };

  const renderValueText = () => {
    const fmt = (v) => (typeof formatValue === "function" ? formatValue(v) : String(v));
    if (Array.isArray(currentValue)) {
      return `${fmt(currentValue[0])} – ${fmt(currentValue[1])}`;
    }
    return fmt(currentValue);
  };

  return (
    <div className={["uni-field", className].filter(Boolean).join(" ")}>
      {(label || showValue) && (
        <div className="uni-field__header">
          {label ? (
            <label className="uni-field__label" htmlFor={controlId}>
              <span>{label}</span>
              {required && <span className="uni-field__required">*</span>}
            </label>
          ) : (
            <span />
          )}
          {showValue && <span className="uni-slider__value">{renderValueText()}</span>}
        </div>
      )}
      <Slider
        id={controlId}
        min={min}
        max={max}
        step={step}
        range={range}
        value={currentValue}
        onChange={handleChange}
        className={["uni-field__control", sliderClassName].filter(Boolean).join(" ")}
        {...props}
      />
      {hint && !errorMessage && <p className="uni-field__hint">{hint}</p>}
      {errorMessage && (
        <p className="uni-field__error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default UniUiSlider;
