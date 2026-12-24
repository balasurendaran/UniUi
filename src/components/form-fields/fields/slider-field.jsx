import React from "react";
import UniUiSlider from "components/slider";
import { toNumericValue } from "components/form-fields/form-helpers";

const SliderField = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  range = false,
  className = "",
  disabled,
  readOnly,
  name,
}) => {
  const numericValue = range ? value : toNumericValue(value);

  return (
    <UniUiSlider
      id={name}
      min={min}
      max={max}
      step={step}
      range={range}
      value={numericValue}
      onChange={onChange}
      disabled={disabled || readOnly}
      className={className}
    />
  );
};

export default SliderField;
