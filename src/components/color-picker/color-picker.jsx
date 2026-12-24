import React, { useId } from "react";
import { ColorPicker } from "antd";
import "components/shared/untitled-controls.css";

/**
 * Untitled UI-inspired Color Picker wrapper built on Ant Design ColorPicker.
 */
const UniUiColorPicker = ({
  id,
  label,
  hint,
  error,
  required = false,
  format = "hex",
  showText = true,
  className = "",
  pickerClassName = "",
  ...props
}) => {
  const generatedId = useId();
  const controlId = id || generatedId;
  const errorMessage = typeof error === "string" ? error : error?.message;

  return (
    <div className={["uni-field", className].filter(Boolean).join(" ")}>
      {label && (
        <label className="uni-field__label" htmlFor={controlId}>
          <span>{label}</span>
          {required && <span className="uni-field__required">*</span>}
        </label>
      )}
      <div
        className={[
          "uni-color-picker__wrap",
          errorMessage ? "uni-color-picker__wrap--error" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <ColorPicker
          id={controlId}
          format={format}
          showText={showText}
          className={pickerClassName}
          {...props}
        />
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

export default UniUiColorPicker;
