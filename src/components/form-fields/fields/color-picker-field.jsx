import React from "react";
import UniUiColorPicker from "components/color-picker";

const ColorPickerField = ({
  value,
  onChange,
  format = "hex",
  size = "small",
  className = "",
  disabled,
  readOnly,
  name,
}) => (
  <UniUiColorPicker
    id={name}
    format={format}
    size={size}
    value={value}
    onChange={(_color, css) => onChange(css)}
    disabled={disabled || readOnly}
    className={className}
  />
);

export default ColorPickerField;
