import React from "react";
import { FIELD_TYPES, PALETTE_GROUPS, getPaletteGroups } from "./field-types";

/**
 * Left sidebar field palette.
 * - Click any tile → adds a new row with that field
 * - When a row is selected, shows an "Add to selected row" hint
 */
const FieldPalette = ({
  fieldTypes = FIELD_TYPES,
  paletteGroups,
  onAddField,
  onAddFieldToRow,
  selectedRowId,
  readOnly = false,
}) => {
  const groups = paletteGroups || getPaletteGroups(fieldTypes) || PALETTE_GROUPS;

  return (
    <aside className="fb-palette">
      <div className="fb-palette__header">
        <p className="fb-palette__title">Field Types</p>
        {readOnly ? (
          <p className="fb-palette__subtitle">Read-only mode</p>
        ) : selectedRowId ? (
          <p className="fb-palette__subtitle fb-palette__subtitle--active">
            Click → new row &nbsp;|&nbsp; ⊕ adds to current row
          </p>
        ) : (
          <p className="fb-palette__subtitle">Click to add as new row</p>
        )}
      </div>

      <div className="fb-palette__scroll">
        {groups.map((group) => {
          const fields = fieldTypes.filter((f) => (f.group || "Custom") === group);
          if (fields.length === 0) return null;
          return (
            <div key={group}>
              <p className="fb-palette__group-label">{group}</p>
              {fields.map((field) => (
                <div key={field.type} className="fb-palette__item-wrap">
                  {/* Main tile — always adds a NEW row */}
                  <button
                    type="button"
                    className={`fb-palette__item${readOnly ? " fb-palette__item--disabled" : ""}`}
                    onClick={() => !readOnly && onAddField(field)}
                    disabled={readOnly}
                    title={readOnly ? "Read-only mode" : `Add ${field.label} as new row`}
                  >
                    <span
                      className="fb-palette__icon"
                      style={field.bg ? { background: field.bg } : undefined}
                    >
                      {field.icon}
                    </span>
                    <span className="fb-palette__label">{field.label}</span>
                  </button>

                  {/* ⊕ button — adds to the currently selected row */}
                  {!readOnly && selectedRowId && onAddFieldToRow && (
                    <button
                      type="button"
                      className="fb-palette__add-to-row"
                      title={`Add ${field.label} to selected row`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddFieldToRow(field);
                      }}
                    >
                      ⊕
                    </button>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default FieldPalette;
