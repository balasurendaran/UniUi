import React, { useId } from "react";
import {
  DEFAULT_ARRAY_ITEM_TYPES,
  FIELD_NAME_REGEX,
  FIELD_TYPES,
  getFieldType,
  slugifyFieldName,
} from "./field-types";

/** Fallback capability checks for types without an explicit `supports` map */
const NO_PLACEHOLDER_TYPES = new Set([
  "switch",
  "checkbox",
  "radio",
  "datePicker",
  "timePicker",
  "otP",
  "fileUpload",
]);
const DEFAULT_VALUE_TYPES = new Set(["text", "textArea", "email", "number"]);
const NO_MIN_MAX_TYPES = new Set([
  "switch",
  "checkbox",
  "radio",
  "datePicker",
  "timePicker",
  "otP",
  "fileUpload",
  "dropdown",
  "phoneInput",
]);
const OPTIONS_TYPES = new Set(["dropdown", "radio", "checkbox"]);

/**
 * Right panel — configure the selected field's properties.
 * All changes call `onChange(updatedField)` immediately.
 */
const FieldConfigPanel = ({
  field,
  fieldTypes = FIELD_TYPES,
  onChange,
  readOnly = false,
  duplicateNames,
  referenceTargets,
  arrayItemTypes,
}) => {
  const datalistId = useId();

  if (!field) {
    return (
      <aside className="fb-config">
        <div className="fb-config__header">
          <p className="fb-config__title">Properties</p>
          <p className="fb-config__field-type fb-config__field-type--empty">
            No field selected
          </p>
        </div>
        <div className="fb-config__scroll">
          <div className="fb-config-empty">
            <div className="fb-config-empty__icon">🎛️</div>
            <p className="fb-config-empty__text">
              Select a field on the canvas to configure its properties
            </p>
          </div>
        </div>
      </aside>
    );
  }

  const typeDef = getFieldType(field.type, fieldTypes) || {};
  const supports = typeDef.supports || {};

  const patchField = (patch) => {
    if (readOnly) return;
    onChange({ ...field, ...patch });
  };

  const update = (key, value) => patchField({ [key]: value });

  const updateLabel = (newLabel) => {
    if (readOnly) return;
    const patch = { label: newLabel };
    if (field._autoName) {
      const slug = slugifyFieldName(newLabel);
      if (slug) {
        patch.name = slug;
      }
    }
    onChange({ ...field, ...patch });
  };

  const updateName = (rawName) => {
    if (readOnly) return;
    const sanitized = rawName.replace(/\s+/g, "_");
    onChange({ ...field, name: sanitized, _autoName: false });
  };

  const updateValidation = (key, value) => {
    if (readOnly) return;
    const nextValidation = { ...(field.validation || {}) };
    if (value === undefined || value === "") {
      delete nextValidation[key];
    } else {
      nextValidation[key] = value;
    }
    onChange({
      ...field,
      validation: Object.keys(nextValidation).length > 0 ? nextValidation : undefined,
    });
  };

  const toggleRequired = (checked) => {
    if (readOnly) return;
    const nextValidation = { ...(field.validation || {}) };
    if (checked) {
      nextValidation.required =
        nextValidation.required || `${field.label || field.name || "Field"} is required`;
      onChange({
        ...field,
        required: true,
        validation: nextValidation,
      });
    } else {
      delete nextValidation.required;
      onChange({
        ...field,
        required: false,
        validation: Object.keys(nextValidation).length > 0 ? nextValidation : undefined,
      });
    }
  };

  /* ── Options helpers ── */
  const addOption = () => {
    if (readOnly) return;
    const opts = field.options || [];
    const idx = opts.length + 1;
    const newOpt =
      field.type === "dropdown"
        ? { key: `option_${idx}`, label: `Option ${idx}` }
        : { value: `option_${idx}`, label: `Option ${idx}` };
    update("options", [...opts, newOpt]);
  };

  const updateOption = (i, key, val) => {
    if (readOnly) return;
    const opts = [...(field.options || [])];
    opts[i] = { ...opts[i], [key]: val };
    update("options", opts);
  };

  const removeOption = (i) => {
    if (readOnly) return;
    const opts = [...(field.options || [])];
    opts.splice(i, 1);
    update("options", opts);
  };

  const showPlaceholder =
    supports.placeholder !== undefined
      ? Boolean(supports.placeholder)
      : !NO_PLACEHOLDER_TYPES.has(field.type);

  const showDefaultValue =
    supports.defaultValue !== undefined
      ? Boolean(supports.defaultValue)
      : DEFAULT_VALUE_TYPES.has(field.type);

  const showRows =
    supports.rows !== undefined ? Boolean(supports.rows) : field.type === "textArea";

  const showSpan = supports.span !== undefined ? Boolean(supports.span) : true;

  const showMinMaxLength =
    supports.minMaxLength !== undefined
      ? Boolean(supports.minMaxLength)
      : !NO_MIN_MAX_TYPES.has(field.type);

  const hasOptions =
    supports.options !== undefined
      ? Boolean(supports.options)
      : OPTIONS_TYPES.has(field.type);

  const showReferenceTarget =
    supports.referenceTarget !== undefined
      ? Boolean(supports.referenceTarget)
      : field.type === "reference";

  const showArrayItemType =
    supports.arrayItemType !== undefined
      ? Boolean(supports.arrayItemType)
      : field.type === "array";

  const validation = field.validation || {};
  const isRequired = Boolean(field.required || validation.required);

  /* ── Field name validation ── */
  const nameValue = field.name || "";
  const isDuplicateName = Boolean(nameValue && duplicateNames?.has(nameValue));
  const nameError = !nameValue
    ? "Field name is required."
    : !FIELD_NAME_REGEX.test(nameValue)
    ? "Use letters, numbers, _ or -, starting with a letter or _."
    : isDuplicateName
    ? `Duplicate field name "${nameValue}". Keys must be unique.`
    : null;

  /* ── Array item type options ── */
  const resolvedArrayItemTypes =
    Array.isArray(arrayItemTypes) && arrayItemTypes.length > 0
      ? arrayItemTypes
      : DEFAULT_ARRAY_ITEM_TYPES;
  const hasCurrentArrayType =
    !field.of || resolvedArrayItemTypes.some((t) => t.value === field.of);

  /* ── Reference target options ── */
  const hasRefTargets = Array.isArray(referenceTargets) && referenceTargets.length > 0;
  const hasCurrentRefTarget =
    !field.to || (hasRefTargets && referenceTargets.some((t) => t.value === field.to));

  return (
    <aside className="fb-config">
      {/* Header */}
      <div className="fb-config__header">
        <p className="fb-config__title">Properties</p>
        <p className="fb-config__field-type">
          <span
            className="fb-config__type-icon"
            style={typeDef.bg ? { background: typeDef.bg } : undefined}
          >
            {typeDef.icon || "🧩"}
          </span>
          <span>{typeDef.label || field.type}</span>
        </p>
      </div>

      <div className="fb-config__scroll">
        {readOnly && (
          <p className="fb-config__readonly-banner">
            Read-only mode — editing is disabled
          </p>
        )}

        {/* ── Basic ── */}
        <div className="fb-form-group">
          <label className="fb-label">Label</label>
          <input
            className="fb-input"
            value={field.label || ""}
            onChange={(e) => updateLabel(e.target.value)}
            placeholder="Field label"
            disabled={readOnly}
          />
        </div>

        <div className="fb-form-group">
          <label className="fb-label">
            Field Name <span className="fb-config__key-hint">(key)</span>
          </label>
          <input
            className={`fb-input${nameError ? " fb-input--error" : ""}`}
            value={nameValue}
            onChange={(e) => updateName(e.target.value)}
            placeholder="field_name"
            aria-invalid={Boolean(nameError)}
            disabled={readOnly}
          />
          {nameError && (
            <p className="fb-config__error" role="alert">
              {nameError}
            </p>
          )}
        </div>

        {/* Help description — available for EVERY field type */}
        <div className="fb-form-group">
          <label className="fb-label">Help description (optional)</label>
          <input
            className="fb-input"
            value={field.description || ""}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Shown below the field"
            disabled={readOnly}
          />
        </div>

        {/* Placeholder */}
        {showPlaceholder && (
          <div className="fb-form-group">
            <label className="fb-label">Placeholder</label>
            <input
              className="fb-input"
              value={field.placeholder || ""}
              onChange={(e) => update("placeholder", e.target.value)}
              placeholder="Hint text"
              disabled={readOnly}
            />
          </div>
        )}

        {/* Default value */}
        {showDefaultValue && (
          <div className="fb-form-group">
            <label className="fb-label">Default Value</label>
            <input
              className="fb-input"
              value={field.defaultValue ?? ""}
              onChange={(e) => update("defaultValue", e.target.value)}
              placeholder="Pre-filled value"
              disabled={readOnly}
            />
          </div>
        )}

        {/* Rows for textarea */}
        {showRows && (
          <div className="fb-form-group">
            <label className="fb-label">Rows</label>
            <input
              className="fb-input"
              type="number"
              min={2}
              max={20}
              value={field.rows || 4}
              onChange={(e) => update("rows", Number(e.target.value))}
              disabled={readOnly}
            />
          </div>
        )}

        {/* Reference target (`field.to`) */}
        {showReferenceTarget && (
          <div className="fb-form-group">
            <label className="fb-label">Target content type</label>
            {hasRefTargets ? (
              <select
                className="fb-select"
                value={field.to || ""}
                onChange={(e) => update("to", e.target.value || undefined)}
                disabled={readOnly}
              >
                <option value="">Select target…</option>
                {referenceTargets.map((target) => (
                  <option key={target.value} value={target.value}>
                    {target.label || target.value}
                  </option>
                ))}
                {!hasCurrentRefTarget && (
                  <option value={field.to}>{field.to}</option>
                )}
              </select>
            ) : (
              <>
                <input
                  className="fb-input"
                  list={datalistId}
                  value={field.to || ""}
                  onChange={(e) => update("to", e.target.value || undefined)}
                  placeholder="e.g. author, category"
                  disabled={readOnly}
                />
                <datalist id={datalistId}>
                  {(referenceTargets || []).map((target) => (
                    <option key={target.value} value={target.value}>
                      {target.label || target.value}
                    </option>
                  ))}
                </datalist>
              </>
            )}
          </div>
        )}

        {/* Array item type (`field.of`) */}
        {showArrayItemType && (
          <div className="fb-form-group">
            <label className="fb-label">Array item type</label>
            <select
              className="fb-select"
              value={field.of || ""}
              onChange={(e) => update("of", e.target.value || undefined)}
              disabled={readOnly}
            >
              <option value="">Select item type…</option>
              {resolvedArrayItemTypes.map((itemType) => (
                <option key={itemType.value} value={itemType.value}>
                  {itemType.label || itemType.value}
                </option>
              ))}
              {!hasCurrentArrayType && (
                <option value={field.of}>{field.of}</option>
              )}
            </select>
          </div>
        )}

        {/* Span (column width) */}
        {showSpan && (
          <div className="fb-form-group">
            <label className="fb-label">
              Column Span <span className="fb-config__span-hint">(1–24)</span>
            </label>
            <select
              className="fb-select"
              value={field.span || 24}
              onChange={(e) => update("span", Number(e.target.value))}
              disabled={readOnly}
            >
              {[6, 8, 12, 16, 18, 24].map((v) => (
                <option key={v} value={v}>
                  {v} {v === 24 ? "(full)" : v === 12 ? "(half)" : ""}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Custom type-specific config renderer */}
        {typeof typeDef.renderConfig === "function" && (
          <>
            <div className="fb-divider" />
            {typeDef.renderConfig(field, patchField)}
          </>
        )}

        <div className="fb-divider" />

        {/* ── Validation ── */}
        <div className="fb-form-group">
          <label className="fb-checkbox-row">
            <input
              type="checkbox"
              checked={isRequired}
              onChange={(e) => toggleRequired(e.target.checked)}
              disabled={readOnly}
            />
            <span>Required</span>
          </label>
        </div>

        {showMinMaxLength && (
          <>
            <div className="fb-form-group">
              <label className="fb-label">Min Length</label>
              <input
                className="fb-input"
                type="number"
                min={0}
                value={validation.minLength?.value ?? ""}
                onChange={(e) =>
                  updateValidation(
                    "minLength",
                    e.target.value
                      ? { value: Number(e.target.value), message: `Min ${e.target.value} characters` }
                      : undefined
                  )
                }
                placeholder="e.g. 3"
                disabled={readOnly}
              />
            </div>

            <div className="fb-form-group">
              <label className="fb-label">Max Length</label>
              <input
                className="fb-input"
                type="number"
                min={0}
                value={validation.maxLength?.value ?? ""}
                onChange={(e) =>
                  updateValidation(
                    "maxLength",
                    e.target.value
                      ? { value: Number(e.target.value), message: `Max ${e.target.value} characters` }
                      : undefined
                  )
                }
                placeholder="e.g. 100"
                disabled={readOnly}
              />
            </div>
          </>
        )}

        {/* Options editor */}
        {hasOptions && (
          <>
            <div className="fb-divider" />
            <label className="fb-label">Options</label>
            <div className="fb-options-list">
              {(field.options || []).map((opt, i) => {
                const labelKey = "label";
                const valueKey = field.type === "dropdown" ? "key" : "value";
                return (
                  <div className="fb-option-row" key={i}>
                    <input
                      className="fb-input fb-option-row__value"
                      value={opt[valueKey] || ""}
                      onChange={(e) => updateOption(i, valueKey, e.target.value)}
                      placeholder="value"
                      disabled={readOnly}
                    />
                    <input
                      className="fb-input"
                      value={opt[labelKey] || ""}
                      onChange={(e) => updateOption(i, labelKey, e.target.value)}
                      placeholder="label"
                      disabled={readOnly}
                    />
                    {!readOnly && (
                      <button
                        type="button"
                        className="fb-icon-btn fb-icon-btn--danger"
                        onClick={() => removeOption(i)}
                        title="Remove"
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            {!readOnly && (
              <button type="button" className="fb-add-option-btn" onClick={addOption}>
                ＋ Add Option
              </button>
            )}
          </>
        )}

        {/* Read-only toggle */}
        <div className="fb-divider" />
        <div className="fb-form-group">
          <label className="fb-checkbox-row">
            <input
              type="checkbox"
              checked={Boolean(field.readOnly)}
              onChange={(e) => update("readOnly", e.target.checked)}
              disabled={readOnly}
            />
            <span>Read Only</span>
          </label>
        </div>

        <div className="fb-form-group">
          <label className="fb-label">Class Name</label>
          <input
            className="fb-input"
            value={field.className || ""}
            onChange={(e) => update("className", e.target.value)}
            placeholder="custom-class"
            disabled={readOnly}
          />
        </div>
      </div>
    </aside>
  );
};

export default FieldConfigPanel;
