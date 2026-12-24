import React from "react";
import { Radio } from "antd";
import { normalizeOptions } from "components/form-fields/form-helpers";

const RadioCardsField = ({
  value,
  onChange,
  options,
  className = "",
  disabled,
  readOnly,
}) => {
  const normalizedOptions = normalizeOptions(options);

  return (
    <Radio.Group
      value={value}
      onChange={(event) => onChange(event?.target?.value ?? event)}
      disabled={disabled || readOnly}
      className={["uni-radio-cards", className].filter(Boolean).join(" ")}
    >
      {normalizedOptions.map((opt) => {
        const isChecked = value === opt.value;
        return (
          <label
            key={String(opt.value)}
            className={[
              "uni-radio-card",
              isChecked ? "uni-radio-card--checked" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <Radio
              value={opt.value}
              disabled={opt.disabled || disabled || readOnly}
            />
            <span className="uni-radio-card__content">
              <span className="uni-radio-card__title">{opt.label}</span>
              {opt.description && (
                <span className="uni-radio-card__desc">{opt.description}</span>
              )}
            </span>
          </label>
        );
      })}
    </Radio.Group>
  );
};

export default RadioCardsField;
