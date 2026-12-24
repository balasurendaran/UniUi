import React, { useState, useEffect, useRef } from "react";
import { FIELD_TYPES, FIELD_NAME_REGEX, getFieldType, getPaletteGroups } from "./field-types";

/* ──────────────────────────────────────────
   Simulated field renderers (live preview)
──────────────────────────────────────────── */
const SimInput = ({ placeholder, type }) => (
  <div className="fb-sim-input">
    {type === "password" ? "••••••••" : placeholder || "Type here…"}
  </div>
);
const SimTextarea = ({ placeholder, rows }) => (
  <div className="fb-sim-input fb-sim-textarea" style={{ height: (rows || 4) * 20 }}>
    {placeholder || "Type here…"}
  </div>
);
const SimSelect = ({ options, placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>{options?.[0]?.label || placeholder || "Select an option"}</span>
    <span className="fb-sim-select__chevron">▼</span>
  </div>
);
const SimRadio = ({ options }) => (
  <div className="fb-sim-radio">
    {(options || [{ label: "Option 1" }, { label: "Option 2" }]).map((o, i) => (
      <div key={i} className="fb-sim-radio-item">
        <div className={`fb-sim-radio-dot${i === 0 ? " fb-sim-radio-dot--checked" : ""}`} />
        {o.label}
      </div>
    ))}
  </div>
);
const SimCheckbox = ({ options, label }) => {
  const items = options?.length ? options : [{ label: label || "I agree" }];
  return (
    <div className="fb-sim-radio">
      {items.map((o, i) => (
        <div key={i} className="fb-sim-checkbox-item">
          <div className="fb-sim-checkbox-box" />
          {o.label}
        </div>
      ))}
    </div>
  );
};
const SimSwitch = ({ label }) => (
  <div className="fb-sim-switch-wrap">
    <div className="fb-sim-switch"><div className="fb-sim-switch-thumb" /></div>
    <span className="fb-sim-switch__label">{label}</span>
  </div>
);
const SimOTP = () => (
  <div className="fb-sim-otp">
    {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="fb-sim-otp-cell" />)}
  </div>
);
const SimPhone = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span className="fb-sim-phone">
      <span className="fb-sim-phone__badge">🇮🇳 +91</span>
      <span>{placeholder || "Enter phone number"}</span>
    </span>
  </div>
);
const SimDate = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>{placeholder || "dd/mm/yyyy"}</span>
    <span className="fb-sim-icon">📅</span>
  </div>
);
const SimTime = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>{placeholder || "hh:mm"}</span>
    <span className="fb-sim-icon">🕐</span>
  </div>
);
const SimFile = () => (
  <div className="fb-sim-file">
    📎 Click or drag a file to upload
  </div>
);
const SimReference = ({ field }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>{field.to ? `Reference → ${field.to}` : field.placeholder || "Select linked item"}</span>
    <span className="fb-sim-select__chevron">▼</span>
  </div>
);
const SimArray = ({ field }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>{field.of ? `List of ${field.of}` : field.placeholder || "Add items…"}</span>
    <span className="fb-sim-select__chevron">＋</span>
  </div>
);
const SimMultiSelect = ({ options, placeholder }) => {
  const chips = (options || [{ label: "Option 1" }, { label: "Option 2" }]).slice(0, 2);
  return (
    <div className="fb-sim-input fb-sim-select">
      <span className="fb-sim-tags">
        {chips.length > 0 ? (
          chips.map((o, i) => (
            <span key={i} className="fb-sim-tag">{o.label}</span>
          ))
        ) : (
          <span>{placeholder || "Select multiple options"}</span>
        )}
      </span>
      <span className="fb-sim-select__chevron">▼</span>
    </div>
  );
};
const SimTags = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span className="fb-sim-tags">
      <span className="fb-sim-tag">tag-1 ×</span>
      <span className="fb-sim-tag">tag-2 ×</span>
      <span className="fb-sim-tags__placeholder">{placeholder || "Add tags…"}</span>
    </span>
  </div>
);
const SimDateTime = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>{placeholder || "dd/mm/yyyy hh:mm"}</span>
    <span className="fb-sim-icon">🗓️</span>
  </div>
);
const SimDateRange = () => (
  <div className="fb-sim-input fb-sim-select">
    <span>Start date → End date</span>
    <span className="fb-sim-icon">📆</span>
  </div>
);
const SimSlider = ({ field }) => (
  <div className="fb-sim-slider">
    <div className="fb-sim-slider__track">
      <div className="fb-sim-slider__fill" />
      <div className="fb-sim-slider__thumb" />
    </div>
    <span className="fb-sim-slider__value">{field.defaultValue ?? 50}</span>
  </div>
);
const SimRating = ({ field }) => {
  const total = Math.min(Math.max(Number(field.count) || 5, 1), 10);
  return (
    <div className="fb-sim-rating">
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={i < 3 ? "fb-sim-rating__star--active" : "fb-sim-rating__star"}>
          ★
        </span>
      ))}
    </div>
  );
};
const SimColorPicker = ({ field }) => {
  const color = typeof field.defaultValue === "string" && field.defaultValue ? field.defaultValue : "#7c3aed";
  return (
    <div className="fb-sim-color">
      <span className="fb-sim-color__swatch" style={{ background: color }} />
      <span className="fb-sim-color__value">{color}</span>
    </div>
  );
};
const SimSearch = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select">
    <span>🔍 {placeholder || "Search…"}</span>
  </div>
);
const SimCurrency = ({ field }) => (
  <div className="fb-sim-input fb-sim-addon">
    <span className="fb-sim-addon__badge">{field.currency || "$"}</span>
    <span>{field.placeholder || "0.00"}</span>
  </div>
);
const SimIp = ({ field }) => (
  <div className="fb-sim-input fb-sim-addon fb-sim-mono">
    <span className="fb-sim-addon__badge">
      {field.version === "v6" ? "IPv6" : field.version === "both" ? "IP" : "IPv4"}
    </span>
    <span>{field.placeholder || "192.168.1.1"}</span>
  </div>
);
const SimCard = ({ placeholder }) => (
  <div className="fb-sim-input fb-sim-select fb-sim-mono">
    <span className="fb-sim-addon">
      <span>💳</span>
      <span>{placeholder || "1234 5678 9012 3456"}</span>
    </span>
    <span className="fb-sim-tag">VISA</span>
  </div>
);
const SimRadioCards = ({ options }) => (
  <div className="fb-sim-radio-cards">
    {(options || [{ label: "Basic", description: "For personal use" }, { label: "Pro", description: "For teams" }]).slice(0, 2).map((o, i) => (
      <div key={i} className={`fb-sim-radio-card${i === 0 ? " fb-sim-radio-card--active" : ""}`}>
        <div className={`fb-sim-radio-dot${i === 0 ? " fb-sim-radio-dot--checked" : ""}`} />
        <div>
          <div className="fb-sim-radio-card__title">{o.label}</div>
          {o.description && <div className="fb-sim-radio-card__desc">{o.description}</div>}
        </div>
      </div>
    ))}
  </div>
);

const SimField = ({ field, typeDef }) => {
  if (typeof typeDef?.renderPreview === "function") {
    return typeDef.renderPreview(field);
  }
  switch (field.type) {
    case "text":
    case "email":
    case "number":
    case "slug":
      return <SimInput placeholder={field.placeholder} />;
    case "url":
      return <SimInput placeholder={field.placeholder || "https://example.com"} />;
    case "search":
      return <SimSearch placeholder={field.placeholder} />;
    case "currency":
      return <SimCurrency field={field} />;
    case "ipAddress":
      return <SimIp field={field} />;
    case "cardInput":
      return <SimCard placeholder={field.placeholder} />;
    case "password":
      return <SimInput placeholder={field.placeholder} type="password" />;
    case "textArea":
      return <SimTextarea placeholder={field.placeholder} rows={field.rows} />;
    case "select":
    case "dropdown":
      return <SimSelect options={field.options} placeholder={field.placeholder} />;
    case "multiSelect":
      return <SimMultiSelect options={field.options} placeholder={field.placeholder} />;
    case "tagInput":
      return <SimTags placeholder={field.placeholder} />;
    case "radio":
      return <SimRadio options={field.options} />;
    case "radioCards":
      return <SimRadioCards options={field.options} />;
    case "checkbox":
    case "checkboxGroup":
      return <SimCheckbox options={field.options} label={field.label} />;
    case "switch":
      return <SimSwitch label={field.label} />;
    case "otP":
      return <SimOTP />;
    case "phoneInput":
      return <SimPhone placeholder={field.placeholder} />;
    case "datePicker":
      return <SimDate placeholder={field.placeholder} />;
    case "timePicker":
      return <SimTime placeholder={field.placeholder} />;
    case "dateTimePicker":
      return <SimDateTime placeholder={field.placeholder} />;
    case "dateRange":
      return <SimDateRange />;
    case "slider":
      return <SimSlider field={field} />;
    case "rating":
      return <SimRating field={field} />;
    case "colorPicker":
      return <SimColorPicker field={field} />;
    case "fileUpload":
      return <SimFile />;
    case "reference":
      return <SimReference field={field} />;
    case "array":
      return <SimArray field={field} />;
    default:
      return <SimInput placeholder={field.placeholder} />;
  }
};

/* ──────────────────────────────────────────
   FieldCard — single field with drag support
──────────────────────────────────────────── */
const FieldCard = ({
  field,
  rowId,
  typeDef,
  isSelected,
  isFirstInRow,
  isLastInRow,
  readOnly,
  hasNameIssue,
  onSelect,
  onDelete,
  onDuplicate,
  onMoveLeft,
  onMoveRight,
  onDragStart,
  onDropOnField,
}) => {
  const showLabel = !["switch"].includes(field.type);
  const [dragOver, setDragOver] = useState(false);

  return (
    <div
      className={[
        "fb-preview-field",
        isSelected ? "fb-preview-field--selected" : "",
        dragOver ? "fb-preview-field--dragover" : "",
        field.className || "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-field-type={field.type}
      data-field-name={field.name}
      style={{ flex: field.span || 24 }}
      onClick={() => onSelect()}

      /* Drag source */
      draggable={!readOnly}
      onDragStart={(e) => {
        if (readOnly) {
          e.preventDefault();
          return;
        }
        e.stopPropagation();
        e.dataTransfer.effectAllowed = "move";
        onDragStart(rowId, field._id);
      }}
      onDragEnd={() => setDragOver(false)}

      /* Drop target — insert before this field */
      onDragOver={(e) => {
        if (readOnly) return;
        e.preventDefault();
        e.stopPropagation();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        if (readOnly) return;
        e.preventDefault();
        e.stopPropagation();
        setDragOver(false);
        onDropOnField(rowId, field._id);
      }}
    >
      {/* Type chip */}
      {isSelected && (
        <div
          className="fb-field-chip"
          style={typeDef?.color ? { background: typeDef.color } : undefined}
        >
          {typeDef?.icon} {typeDef?.label || field.type}
        </div>
      )}

      {/* Drag handle */}
      {!readOnly && (
        <div className="fb-drag-handle" title="Drag to reorder">⠿</div>
      )}

      {/* Actions overlay */}
      {!readOnly && (
        <div className="fb-preview-field__overlay" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="fb-icon-btn" title="Move Left" onClick={onMoveLeft} disabled={isFirstInRow}>←</button>
          <button type="button" className="fb-icon-btn" title="Move Right" onClick={onMoveRight} disabled={isLastInRow}>→</button>
          <button type="button" className="fb-icon-btn" title="Duplicate" onClick={onDuplicate}>⧉</button>
          <button type="button" className="fb-icon-btn fb-icon-btn--danger" title="Delete" onClick={onDelete}>🗑</button>
        </div>
      )}

      {/* Label */}
      {showLabel && (
        <div className="fb-preview-field__label">
          <span>{field.label || typeDef?.label || field.type}</span>
          {(field.validation?.required || field.required) && (
            <span className="fb-preview-field__required">*</span>
          )}
          {hasNameIssue && (
            <span className="fb-preview-field__invalid-badge" title="Invalid or duplicate field name">
              ! key
            </span>
          )}
        </div>
      )}

      {/* Simulated control */}
      <SimField field={field} typeDef={typeDef} />

      {/* Help description */}
      {field.description && (
        <p className="fb-preview-field__description">{field.description}</p>
      )}

      {/* Span badge */}
      <div className="fb-span-badge">{field.span || 24}/24</div>
    </div>
  );
};

/* ──────────────────────────────────────────
   RowDropZone — thin droppable strip between rows
──────────────────────────────────────────── */
const RowDropZone = ({ afterRowId, readOnly, onDropAsNewRow }) => {
  const [active, setActive] = useState(false);
  if (readOnly) return null;
  return (
    <div
      className={`fb-row-dropzone${active ? " fb-row-dropzone--active" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={(e) => { e.preventDefault(); setActive(false); onDropAsNewRow(afterRowId); }}
    >
      {active && <span className="fb-row-dropzone__label">Drop here to create a new row</span>}
    </div>
  );
};

/* ──────────────────────────────────────────
   RowContainer
──────────────────────────────────────────── */
const RowContainer = ({
  row,
  rowIndex,
  totalRows,
  selected,
  fieldTypes,
  paletteGroups,
  readOnly,
  duplicateNames,
  onSelectField,
  onDeleteField,
  onDuplicateField,
  onMoveField,
  onDeleteRow,
  onDuplicateRow,
  onMoveRow,
  onAddFieldToRow,
  onDragStart,
  onDropOnRow,
  onDropOnField,
}) => {
  const [rowDragOver, setRowDragOver] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef(null);
  const isRowSelected = selected?.rowId === row._id;

  useEffect(() => {
    if (!pickerOpen) return;
    const handleOutsideClick = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [pickerOpen]);

  return (
    <div
      className={[
        "fb-row-container",
        isRowSelected ? "fb-row-container--active" : "",
        rowDragOver ? "fb-row-container--dragover" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      /* Drop whole row = append to end of this row */
      onDragOver={(e) => {
        if (readOnly) return;
        e.preventDefault();
        setRowDragOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setRowDragOver(false);
      }}
      onDrop={(e) => {
        if (readOnly) return;
        e.preventDefault();
        setRowDragOver(false);
        onDropOnRow(row._id);
      }}
    >
      {/* Row toolbar */}
      <div className="fb-row-toolbar">
        <span className="fb-row-label">
          Row {rowIndex + 1}
          <span className="fb-row-count">{row.fields.length} field{row.fields.length !== 1 ? "s" : ""}</span>
        </span>
        {!readOnly && (
          <div className="fb-row-actions">
            <div className="fb-add-field-wrap" ref={pickerRef}>
              <button
                type="button"
                className="fb-btn fb-btn--add-field"
                title="Add field to this row"
                aria-haspopup="menu"
                aria-expanded={pickerOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  setPickerOpen((open) => !open);
                }}
              >
                ⊕ Add Field to Row
              </button>
              {pickerOpen && (
                <div
                  className="fb-field-picker"
                  role="menu"
                  aria-label="Choose a field type to add to this row"
                  onClick={(e) => e.stopPropagation()}
                >
                  {paletteGroups.map((group) => {
                    const groupFields = fieldTypes.filter((f) => (f.group || "Custom") === group);
                    if (groupFields.length === 0) return null;
                    return (
                      <div key={group} className="fb-field-picker__group">
                        <div className="fb-field-picker__group-label">{group}</div>
                        <div className="fb-field-picker__grid">
                          {groupFields.map((fieldType) => (
                            <button
                              key={fieldType.type}
                              type="button"
                              role="menuitem"
                              className="fb-field-picker__item"
                              onClick={() => {
                                onAddFieldToRow(fieldType, row._id);
                                setPickerOpen(false);
                              }}
                            >
                              <span
                                className="fb-field-picker__icon"
                                style={fieldType.bg ? { background: fieldType.bg } : undefined}
                              >
                                {fieldType.icon}
                              </span>
                              <span className="fb-field-picker__label">{fieldType.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <button type="button" className="fb-icon-btn" title="Move Up" onClick={() => onMoveRow(row._id, -1)} disabled={rowIndex === 0}>↑</button>
            <button type="button" className="fb-icon-btn" title="Move Down" onClick={() => onMoveRow(row._id, 1)} disabled={rowIndex === totalRows - 1}>↓</button>
            <button type="button" className="fb-icon-btn" title="Duplicate Row" onClick={() => onDuplicateRow(row._id)}>⧉</button>
            <button type="button" className="fb-icon-btn fb-icon-btn--danger" title="Delete Row" onClick={() => onDeleteRow(row._id)}>🗑</button>
          </div>
        )}
      </div>

      {/* Fields side-by-side */}
      <div className="fb-row-fields">
        {row.fields.map((field, fi) => {
          const typeDef = getFieldType(field.type, fieldTypes);
          const hasNameIssue =
            !field.name ||
            !FIELD_NAME_REGEX.test(field.name) ||
            Boolean(duplicateNames?.has(field.name));
          return (
            <FieldCard
              key={field._id}
              field={field}
              rowId={row._id}
              typeDef={typeDef}
              isSelected={selected?.fieldId === field._id}
              isFirstInRow={fi === 0}
              isLastInRow={fi === row.fields.length - 1}
              readOnly={readOnly}
              hasNameIssue={hasNameIssue}
              onSelect={() => onSelectField(row._id, field._id)}
              onDelete={() => onDeleteField(row._id, field._id)}
              onDuplicate={() => onDuplicateField(row._id, field._id)}
              onMoveLeft={() => onMoveField(row._id, field._id, -1)}
              onMoveRight={() => onMoveField(row._id, field._id, 1)}
              onDragStart={onDragStart}
              onDropOnField={onDropOnField}
            />
          );
        })}
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────
   FormCanvas — main export
──────────────────────────────────────────── */
const FormCanvas = ({
  rows,
  selected,
  formMeta,
  fieldTypes = FIELD_TYPES,
  paletteGroups,
  readOnly = false,
  duplicateNames,
  onSelectField,
  onDeleteField,
  onDuplicateField,
  onMoveField,
  onDeleteRow,
  onDuplicateRow,
  onMoveRow,
  onAddFieldToRow,
  onDragStart,
  onDropOnRow,
  onDropAsNewRow,
}) => {
  const groups = paletteGroups || getPaletteGroups(fieldTypes);

  return (
    <div className="fb-designer">
      <div className="fb-form-preview">
        {/* Form header */}
        <div className="fb-form-preview__header">
          <h2 className="fb-form-preview__title">{formMeta?.sectionTitle || "My Form"}</h2>
          {formMeta?.description && <p className="fb-form-preview__desc">{formMeta.description}</p>}
        </div>

        {/* Body */}
        <div className="fb-form-preview__body">
          {rows.length === 0 ? (
            <div className="fb-form-preview__empty">
              <div className="fb-form-preview__empty-icon">🏗️</div>
              <p className="fb-form-preview__empty-title">Your form is empty</p>
              <p className="fb-form-preview__empty-hint">
                {readOnly
                  ? "No fields configured in this form"
                  : "Click a field type in the left panel to start building"}
              </p>
            </div>
          ) : (
            <>
              {rows.map((row, ri) => (
                <React.Fragment key={row._id}>
                  <RowContainer
                    row={row}
                    rowIndex={ri}
                    totalRows={rows.length}
                    selected={selected}
                    fieldTypes={fieldTypes}
                    paletteGroups={groups}
                    readOnly={readOnly}
                    duplicateNames={duplicateNames}
                    onSelectField={onSelectField}
                    onDeleteField={onDeleteField}
                    onDuplicateField={onDuplicateField}
                    onMoveField={onMoveField}
                    onDeleteRow={onDeleteRow}
                    onDuplicateRow={onDuplicateRow}
                    onMoveRow={onMoveRow}
                    onAddFieldToRow={onAddFieldToRow}
                    onDragStart={onDragStart}
                    onDropOnRow={onDropOnRow}
                    onDropOnField={onDropOnRow} /* field-level drop uses row drop handler */
                  />
                  {/* Drop zone between rows */}
                  <RowDropZone
                    afterRowId={row._id}
                    readOnly={readOnly}
                    onDropAsNewRow={onDropAsNewRow}
                  />
                </React.Fragment>
              ))}

              <div className="fb-sim-submit-wrap">
                <div className="fb-sim-submit">{formMeta?.submitLabel || "Submit"}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormCanvas;
