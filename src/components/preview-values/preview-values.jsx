import React from "react";
import "./preview-values.css";

const UniUiPreviewValues = ({ values, touchedFields, dirtyFields }) => {
  /**
   * Serialize a nested object of form values, converting any
   * AntD DatePicker/TimePicker values (Moment/Dayjs) to strings
   * in the format "YYYY-MM-DD HH:mm:ss".
   * @param {object} values - The object to serialize.
   * @returns {object} The serialized object.
   */
  function serializeValues(values) {
    if (!values || typeof values !== "object") return values;
    const result = Array.isArray(values) ? [] : {};
    for (const key in values) {
      const val = values[key];
      if (val && typeof val === "object" && typeof val.format === "function") {
        // AntD DatePicker/TimePicker value (Moment/Dayjs)
        result[key] = val.format("YYYY-MM-DD HH:mm:ss");
      } else if (val && typeof val === "object") {
        result[key] = serializeValues(val);
      } else {
        result[key] = val;
      }
    }
    return result;
  }

  return (
    <div className="uni-preview-values">
      <h3>Preview Values</h3>
      <pre className="uni-preview-values__pre">
        {JSON.stringify(
          {
            values: serializeValues(values),
            touchedFields,
            dirtyFields,
          },
          null,
          2
        )}
      </pre>
    </div>
  );
};

export default UniUiPreviewValues;
