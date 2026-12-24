import React from "react";
import UniUiRating from "components/rating";
import { toNumericValue } from "components/form-fields/form-helpers";

const RatingField = ({
  value,
  onChange,
  count = 5,
  allowHalf = false,
  className = "",
  disabled,
  readOnly,
  name,
}) => (
  <UniUiRating
    id={name}
    count={count}
    allowHalf={allowHalf}
    value={toNumericValue(value)}
    onChange={onChange}
    disabled={disabled || readOnly}
    className={className}
  />
);

export default RatingField;
