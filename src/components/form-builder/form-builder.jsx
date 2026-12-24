import React, {
  useState,
  useCallback,
  useRef,
  useEffect,
  useMemo,
  forwardRef,
  useImperativeHandle,
} from "react";
import "./form-builder.css";
import FieldPalette from "./field-palette";
import FormCanvas from "./form-canvas";
import FieldConfigPanel from "./field-config-panel";
import FormFields from "components/form-fields";
import { resolveFieldTypes, getPaletteGroups } from "./field-types";

/* ─────────────────────────────────────────────
   ID generator
───────────────────────────────────────────── */
let _cnt = 0;
const uid = (prefix = "id") => `${prefix}_${++_cnt}_${Date.now() % 1e6}`;

const DEFAULT_META = {
  sectionKey: "section_1",
  sectionTitle: "My Form",
  submitLabel: "Submit",
  description: "",
  sectionClass: "",
};

/* ─────────────────────────────────────────────
   Hydrate internal state from an external formConfig
───────────────────────────────────────────── */
const hydrateConfig = (config) => {
  if (!config || typeof config !== "object") {
    return {
      rows: [],
      meta: { ...DEFAULT_META },
      extraConfig: null,
      extraSection: null,
    };
  }

  const sections = Array.isArray(config.sections) ? config.sections : [];
  const firstSection = sections[0] || {};
  const {
    key: sectionKey,
    title: sectionTitle,
    description,
    className: sectionClass,
    fieldGroups = [],
    ...extraSection
  } = firstSection;

  const {
    sections: _ignoredSections,
    submitButton,
    previewValues,
    ...extraTopLevel
  } = config;

  const rows = fieldGroups.map((group) => {
    const { _id, key, fields = [], ...extraRow } = group || {};
    const rowId = _id || key || uid("row");
    return {
      ...extraRow,
      ...(key ? { key } : {}),
      _id: rowId,
      fields: (Array.isArray(fields) ? fields : []).map((f) => {
        const fieldCopy = { ...(f || {}) };
        const isRequired = Boolean(fieldCopy.required || fieldCopy.validation?.required);
        const validation = fieldCopy.validation ? { ...fieldCopy.validation } : undefined;
        return {
          ...fieldCopy,
          _id: fieldCopy._id || uid("fld"),
          _autoName: false,
          required: isRequired,
          ...(validation ? { validation } : {}),
        };
      }),
    };
  });

  const meta = {
    sectionKey: sectionKey || "section_1",
    sectionTitle: sectionTitle ?? "My Form",
    submitLabel: submitButton?.children ?? "Submit",
    description: description ?? "",
    sectionClass: sectionClass ?? "",
  };

  return {
    rows,
    meta,
    extraConfig: {
      ...extraTopLevel,
      extraSections: sections.slice(1),
      submitButton: submitButton ? { ...submitButton } : null,
      previewValues: previewValues ? { ...previewValues } : null,
    },
    extraSection,
  };
};

/* ─────────────────────────────────────────────
   formConfig builder
   rows[] → fieldGroups[] (plug-and-play with <FormFields />)
───────────────────────────────────────────── */
const buildFormConfig = (rows, meta, extraConfig, extraSection) => {
  const fieldGroups = rows.map((row, ri) => {
    const { _id, key: _existingKey, fields, ...extraRow } = row;
    return {
      ...extraRow,
      key: _id || _existingKey || `row_${ri + 1}`,
      fields: fields.map((rawField) => {
        const { _id: _fId, _autoName, ...rest } = rawField;

        if (rest.description === "" || rest.description === undefined) {
          delete rest.description;
        }

        if (rest.validation) {
          const nextValidation = { ...rest.validation };
          Object.keys(nextValidation).forEach((k) => {
            if (nextValidation[k] === undefined || nextValidation[k] === "") {
              delete nextValidation[k];
            }
          });
          if (Object.keys(nextValidation).length === 0) {
            delete rest.validation;
          } else {
            rest.validation = nextValidation;
          }
        }

        return rest;
      }),
    };
  });

  const {
    extraSections = [],
    submitButton: baseSubmitButton,
    previewValues: basePreviewValues,
    ...extraTopLevel
  } = extraConfig || {};

  const primarySection = {
    visible: true,
    ...(extraSection || {}),
    key: meta.sectionKey || "section_1",
    title: meta.sectionTitle || "Form",
    className: meta.sectionClass || "",
    description: meta.description || "",
    fieldGroups,
  };

  return {
    ...extraTopLevel,
    sections: [primarySection, ...extraSections],
    submitButton: {
      type: "primary",
      className: "",
      style: { marginTop: "20px" },
      ...(baseSubmitButton || {}),
      children: meta.submitLabel || "Submit",
    },
    previewValues: basePreviewValues || { visible: false },
  };
};

const cloneRow = (row) => ({
  ...row,
  _id: uid("row"),
  key: undefined,
  fields: row.fields.map((f) => ({
    ...f,
    _id: uid("fld"),
    _autoName: false,
    name: `${f.name}_copy`,
  })),
});

const redistributeSpans = (fields) => {
  const even = Math.floor(24 / fields.length);
  return fields.map((f, i) => ({
    ...f,
    span: i === fields.length - 1 ? 24 - even * (fields.length - 1) : even,
  }));
};

const buildPreviewKey = (rows) =>
  JSON.stringify(
    rows.map((r) => [
      r._id,
      r.fields.map((f) => [
        f._id,
        f.name,
        f.type,
        f.defaultValue,
        f.options,
        f.required,
        f.readOnly,
        f.to,
        f.of,
        f.validation,
      ]),
    ]),
    (_k, v) => (v instanceof RegExp ? v.toString() : v)
  );

/* ─────────────────────────────────────────────
   Field factory
───────────────────────────────────────────── */
function makeField(typeDef, id) {
  if (!typeDef?.type) {
    throw new TypeError("makeField requires a field type definition with a `type` property");
  }
  const defaults = typeDef.defaults || {};
  return {
    _id: id,
    _autoName: true,
    type: typeDef.type,
    name: `${typeDef.type}_${Date.now() % 100000}`,
    label: defaults.label || typeDef.label,
    placeholder: defaults.placeholder || "",
    readOnly: false,
    className: "",
    span: 24,
    ...defaults,
    ...(defaults.validation ? { validation: { ...defaults.validation } } : {}),
  };
}

/* ─────────────────────────────────────────────
   Main FormBuilder
───────────────────────────────────────────── */
const FormBuilder = forwardRef(
  (
    {
      onExport,
      initialConfig,
      onChange,
      readOnly = false,
      fieldTypes: fieldTypesProp,
      customFieldTypes,
      hideTopBar = false,
      hideExportButton = false,
      hideClearAll = false,
      exportLabel = "{ } View formConfig",
      switchToJsonOnExport = true,
      onConfirmClear,
      referenceTargets,
      arrayItemTypes,
    },
    ref
  ) => {
    const initialHydrated = useMemo(() => hydrateConfig(initialConfig), []); // eslint-disable-line react-hooks/exhaustive-deps

    const [rows, setRows] = useState(initialHydrated.rows);
    const [selected, setSelected] = useState(null); // { rowId, fieldId }
    const [activeTab, setActiveTab] = useState("designer");
    const [copied, setCopied] = useState(false);
    const [previewResult, setPreviewResult] = useState(null); // null | { data, ts }
    const [formMeta, setFormMeta] = useState(initialHydrated.meta);
    const [extraState, setExtraState] = useState({
      extraConfig: initialHydrated.extraConfig,
      extraSection: initialHydrated.extraSection,
    });

    // Track whether the next formConfig change originated from user editing
    const dirtyEmitRef = useRef(false);
    const prevInitialConfigRef = useRef(initialConfig);

    // Drag state (stored in ref to avoid re-render during drag)
    const dragRef = useRef(null); // { rowId, fieldId }

    // Resolved field palette definitions
    const resolvedFieldTypes = useMemo(
      () => resolveFieldTypes(fieldTypesProp, customFieldTypes),
      [fieldTypesProp, customFieldTypes]
    );
    const paletteGroups = useMemo(
      () => getPaletteGroups(resolvedFieldTypes),
      [resolvedFieldTypes]
    );

    /* ── Re-hydrate when initialConfig reference changes ── */
    const applyConfig = useCallback((config) => {
      const next = hydrateConfig(config);
      dirtyEmitRef.current = false;
      setRows(next.rows);
      setFormMeta(next.meta);
      setExtraState({
        extraConfig: next.extraConfig,
        extraSection: next.extraSection,
      });
      setSelected(null);
      setPreviewResult(null);
    }, []);

    useEffect(() => {
      if (prevInitialConfigRef.current === initialConfig) return;
      prevInitialConfigRef.current = initialConfig;
      applyConfig(initialConfig);
    }, [initialConfig, applyConfig]);

    /* ── Derived ── */
    const totalFields = rows.reduce((s, r) => s + r.fields.length, 0);
    const requiredCount = rows.reduce(
      (s, r) => s + r.fields.filter((f) => f.validation?.required || f.required).length,
      0
    );

    const duplicateNames = useMemo(() => {
      const counts = new Map();
      for (const row of rows) {
        for (const f of row.fields) {
          if (!f.name) continue;
          counts.set(f.name, (counts.get(f.name) || 0) + 1);
        }
      }
      const dupes = new Set();
      for (const [name, count] of counts.entries()) {
        if (count > 1) dupes.add(name);
      }
      return dupes;
    }, [rows]);

    const selectedField = (() => {
      if (!selected) return null;
      const row = rows.find((r) => r._id === selected.rowId);
      return row?.fields.find((f) => f._id === selected.fieldId) || null;
    })();

    const formConfig = useMemo(
      () => buildFormConfig(rows, formMeta, extraState.extraConfig, extraState.extraSection),
      [rows, formMeta, extraState]
    );

    const jsonString = useMemo(() => JSON.stringify(formConfig, null, 2), [formConfig]);

    // Emit onChange only after user-triggered mutations
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    useEffect(() => {
      if (!dirtyEmitRef.current) return;
      dirtyEmitRef.current = false;
      onChangeRef.current?.(formConfig);
    }, [formConfig]);

    const markDirty = useCallback(() => {
      dirtyEmitRef.current = true;
    }, []);

    /* ── Imperative ref handle ── */
    useImperativeHandle(
      ref,
      () => ({
        getConfig: () => formConfig,
        reset: (config) => applyConfig(config !== undefined ? config : initialConfig),
        clear: () => {
          dirtyEmitRef.current = true;
          setRows([]);
          setSelected(null);
          setPreviewResult(null);
        },
        setActiveTab: (tab) => {
          setActiveTab(tab);
          if (tab !== "preview") setPreviewResult(null);
        },
      }),
      [formConfig, applyConfig, initialConfig]
    );

    const updateMeta = (key, val) => {
      if (readOnly) return;
      markDirty();
      setFormMeta((m) => ({ ...m, [key]: val }));
    };

    const handleCopy = () => {
      navigator.clipboard.writeText(jsonString).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    };

    /* ── Preview ── */
    const handlePreviewSubmit = (data) => {
      setPreviewResult({ data, ts: new Date().toLocaleTimeString() });
    };
    const handlePreviewReset = () => setPreviewResult(null);

    /* ════════════════════════════════════════
       Row-level operations
    ════════════════════════════════════════ */
    const addFieldAsNewRow = useCallback(
      (typeDef) => {
        if (readOnly || !typeDef?.type) return;
        const fieldId = uid("fld");
        const rowId = uid("row");
        markDirty();
        setRows((prev) => [...prev, { _id: rowId, fields: [makeField(typeDef, fieldId)] }]);
        setSelected({ rowId, fieldId });
      },
      [readOnly, markDirty]
    );

    const addFieldToRow = useCallback(
      (typeDef, rowId) => {
        if (readOnly || !typeDef?.type || !rowId) return;
        const fieldId = uid("fld");
        markDirty();
        setRows((prev) => {
          const idx = prev.findIndex((r) => r._id === rowId);
          if (idx === -1) return prev;
          const newFields = [...prev[idx].fields, makeField(typeDef, fieldId)];
          const updated = [...prev];
          updated[idx] = { ...prev[idx], fields: redistributeSpans(newFields) };
          return updated;
        });
        setSelected({ rowId, fieldId });
      },
      [readOnly, markDirty]
    );

    const duplicateRow = useCallback(
      (rowId) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) => {
          const idx = prev.findIndex((r) => r._id === rowId);
          if (idx === -1) return prev;
          const clone = cloneRow(prev[idx]);
          const next = [...prev];
          next.splice(idx + 1, 0, clone);
          return next;
        });
      },
      [readOnly, markDirty]
    );

    const deleteRow = useCallback(
      (rowId) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) => prev.filter((r) => r._id !== rowId));
        setSelected((s) => (s?.rowId === rowId ? null : s));
      },
      [readOnly, markDirty]
    );

    const moveRow = useCallback(
      (rowId, dir) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) => {
          const idx = prev.findIndex((r) => r._id === rowId);
          const target = idx + dir;
          if (target < 0 || target >= prev.length) return prev;
          const next = [...prev];
          [next[idx], next[target]] = [next[target], next[idx]];
          return next;
        });
      },
      [readOnly, markDirty]
    );

    /* ════════════════════════════════════════
       Field-level operations
    ════════════════════════════════════════ */
    const updateField = useCallback(
      (rowId, updatedField) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) =>
          prev.map((r) =>
            r._id === rowId
              ? { ...r, fields: r.fields.map((f) => (f._id === updatedField._id ? updatedField : f)) }
              : r
          )
        );
      },
      [readOnly, markDirty]
    );

    const duplicateField = useCallback(
      (rowId, fieldId) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) => {
          const rowIdx = prev.findIndex((r) => r._id === rowId);
          if (rowIdx === -1) return prev;
          const row = prev[rowIdx];
          const fIdx = row.fields.findIndex((f) => f._id === fieldId);
          if (fIdx === -1) return prev;
          const clone = {
            ...row.fields[fIdx],
            _id: uid("fld"),
            _autoName: false,
            name: `${row.fields[fIdx].name}_copy`,
          };
          const newFields = [...row.fields];
          newFields.splice(fIdx + 1, 0, clone);
          const updated = [...prev];
          updated[rowIdx] = { ...row, fields: redistributeSpans(newFields) };
          setSelected({ rowId, fieldId: clone._id });
          return updated;
        });
      },
      [readOnly, markDirty]
    );

    const deleteField = useCallback(
      (rowId, fieldId) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) => {
          const rowIdx = prev.findIndex((r) => r._id === rowId);
          if (rowIdx === -1) return prev;
          const row = prev[rowIdx];
          const newFields = row.fields.filter((f) => f._id !== fieldId);
          if (newFields.length === 0) return prev.filter((r) => r._id !== rowId);
          const updated = [...prev];
          updated[rowIdx] = { ...row, fields: redistributeSpans(newFields) };
          return updated;
        });
        setSelected((s) => (s?.rowId === rowId && s?.fieldId === fieldId ? null : s));
      },
      [readOnly, markDirty]
    );

    const moveFieldInRow = useCallback(
      (rowId, fieldId, dir) => {
        if (readOnly) return;
        markDirty();
        setRows((prev) => {
          const rowIdx = prev.findIndex((r) => r._id === rowId);
          if (rowIdx === -1) return prev;
          const row = prev[rowIdx];
          const fIdx = row.fields.findIndex((f) => f._id === fieldId);
          const target = fIdx + dir;
          if (target < 0 || target >= row.fields.length) return prev;
          const newFields = [...row.fields];
          [newFields[fIdx], newFields[target]] = [newFields[target], newFields[fIdx]];
          const updated = [...prev];
          updated[rowIdx] = { ...row, fields: newFields };
          return updated;
        });
      },
      [readOnly, markDirty]
    );

    /* ════════════════════════════════════════
       Drag-and-Drop — move field between rows
       Uses HTML5 native drag API (no deps)
    ════════════════════════════════════════ */
    const handleDragStart = useCallback(
      (rowId, fieldId) => {
        if (readOnly) return;
        dragRef.current = { rowId, fieldId };
      },
      [readOnly]
    );

    const handleDropOnRow = useCallback(
      (targetRowId, targetFieldId = null) => {
        if (readOnly) return;
        const drag = dragRef.current;
        if (!drag) return;
        if (drag.rowId === targetRowId && drag.fieldId === targetFieldId) return;

        markDirty();
        setRows((prev) => {
          const srcRowIdx = prev.findIndex((r) => r._id === drag.rowId);
          if (srcRowIdx === -1) return prev;
          const srcRow = prev[srcRowIdx];
          const draggedField = srcRow.fields.find((f) => f._id === drag.fieldId);
          if (!draggedField) return prev;

          let next = [...prev];

          const srcFields = srcRow.fields.filter((f) => f._id !== drag.fieldId);
          if (srcFields.length === 0) {
            next = next.filter((r) => r._id !== drag.rowId);
          } else {
            const srcIdx = next.findIndex((r) => r._id === drag.rowId);
            next[srcIdx] = { ...srcRow, fields: redistributeSpans(srcFields) };
          }

          const tgtRowIdx = next.findIndex((r) => r._id === targetRowId);
          if (tgtRowIdx === -1) return next;
          const tgtRow = next[tgtRowIdx];
          const tgtFields = [...tgtRow.fields];

          if (targetFieldId) {
            const beforeIdx = tgtFields.findIndex((f) => f._id === targetFieldId);
            tgtFields.splice(beforeIdx >= 0 ? beforeIdx : tgtFields.length, 0, draggedField);
          } else {
            tgtFields.push(draggedField);
          }

          next[tgtRowIdx] = { ...tgtRow, fields: redistributeSpans(tgtFields) };
          setSelected({ rowId: targetRowId, fieldId: drag.fieldId });
          return next;
        });

        dragRef.current = null;
      },
      [readOnly, markDirty]
    );

    const handleDropAsNewRow = useCallback(
      (afterRowId) => {
        if (readOnly) return;
        const drag = dragRef.current;
        if (!drag) return;

        markDirty();
        setRows((prev) => {
          const srcRowIdx = prev.findIndex((r) => r._id === drag.rowId);
          if (srcRowIdx === -1) return prev;
          const srcRow = prev[srcRowIdx];
          const draggedField = srcRow.fields.find((f) => f._id === drag.fieldId);
          if (!draggedField) return prev;

          let next = [...prev];

          const srcFields = srcRow.fields.filter((f) => f._id !== drag.fieldId);
          if (srcFields.length === 0) {
            next = next.filter((r) => r._id !== drag.rowId);
          } else {
            const si = next.findIndex((r) => r._id === drag.rowId);
            next[si] = { ...srcRow, fields: redistributeSpans(srcFields) };
          }

          const afterIdx = next.findIndex((r) => r._id === afterRowId);
          const newRowId = uid("row");
          const newRow = { _id: newRowId, fields: [{ ...draggedField, span: 24 }] };
          next.splice(afterIdx + 1, 0, newRow);
          setSelected({ rowId: newRowId, fieldId: drag.fieldId });
          return next;
        });

        dragRef.current = null;
      },
      [readOnly, markDirty]
    );

    /* ── Clear / Export ── */
    const clearAll = async () => {
      if (readOnly || rows.length === 0) return;
      const confirmed = onConfirmClear
        ? await onConfirmClear()
        : window.confirm("Clear all rows? This cannot be undone.");
      if (confirmed) {
        markDirty();
        setRows([]);
        setSelected(null);
        setPreviewResult(null);
      }
    };

    const handleExport = () => {
      if (switchToJsonOnExport !== false) {
        setActiveTab("json");
      }
      if (onExport) onExport(formConfig);
    };

    const showClearButton = !hideClearAll && !readOnly;
    const showExportButton = !hideExportButton;

    /* ════════════════════════════════════════
       Render
    ════════════════════════════════════════ */
    return (
      <div className={`fb-root${readOnly ? " fb-root--readonly" : ""}`}>
        {/* Left: Palette */}
        <FieldPalette
          fieldTypes={resolvedFieldTypes}
          paletteGroups={paletteGroups}
          onAddField={addFieldAsNewRow}
          onAddFieldToRow={selected?.rowId ? (td) => addFieldToRow(td, selected.rowId) : null}
          selectedRowId={selected?.rowId || null}
          readOnly={readOnly}
        />

        {/* Center */}
        <div className="fb-main">
          {/* Top bar */}
          {!hideTopBar && (
            <div className="fb-topbar">
              <span className="fb-topbar__logo">⚡ UniUi Form Builder</span>
              <div className="fb-topbar__meta">
                <input
                  className="fb-input"
                  value={formMeta.sectionTitle}
                  onChange={(e) => updateMeta("sectionTitle", e.target.value)}
                  placeholder="Form title"
                  disabled={readOnly}
                />
                <input
                  className="fb-input"
                  value={formMeta.description}
                  onChange={(e) => updateMeta("description", e.target.value)}
                  placeholder="Description (optional)"
                  disabled={readOnly}
                />
                <input
                  className="fb-input fb-topbar__submit-input"
                  value={formMeta.submitLabel}
                  onChange={(e) => updateMeta("submitLabel", e.target.value)}
                  placeholder="Submit label"
                  disabled={readOnly}
                />
              </div>
            </div>
          )}

          {/* Tab bar */}
          <div className="fb-tabs">
            <div className="fb-tabs__left">
              {[
                { id: "designer", label: "🎨 Designer" },
                { id: "preview", label: "👁 Preview" },
                { id: "json", label: "{ } JSON Config" },
              ].map(({ id, label }) => (
                <div
                  key={id}
                  className={`fb-tab${activeTab === id ? " fb-tab--active" : ""}`}
                  onClick={() => {
                    setActiveTab(id);
                    if (id !== "preview") setPreviewResult(null);
                  }}
                >
                  {label}
                  {id === "json" && totalFields > 0 && (
                    <span className="fb-stats-badge fb-tabs__badge">{totalFields}</span>
                  )}
                </div>
              ))}
            </div>
            {(showClearButton || showExportButton) && (
              <div className="fb-tabs__right">
                {showClearButton && (
                  <button
                    type="button"
                    className="fb-btn fb-btn--danger-ghost"
                    onClick={clearAll}
                    disabled={rows.length === 0}
                  >
                    🗑 Clear all
                  </button>
                )}
                {showExportButton && (
                  <button
                    type="button"
                    className="fb-btn fb-btn--primary"
                    onClick={handleExport}
                    disabled={rows.length === 0}
                  >
                    {exportLabel}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="fb-content">
            {/* ── Designer ── */}
            {activeTab === "designer" && (
              <FormCanvas
                rows={rows}
                selected={selected}
                formMeta={formMeta}
                fieldTypes={resolvedFieldTypes}
                paletteGroups={paletteGroups}
                readOnly={readOnly}
                duplicateNames={duplicateNames}
                onSelectField={(rowId, fieldId) => setSelected({ rowId, fieldId })}
                onDeleteField={deleteField}
                onDuplicateField={duplicateField}
                onMoveField={moveFieldInRow}
                onDeleteRow={deleteRow}
                onDuplicateRow={duplicateRow}
                onMoveRow={moveRow}
                onAddFieldToRow={addFieldToRow}
                onDragStart={handleDragStart}
                onDropOnRow={handleDropOnRow}
                onDropAsNewRow={handleDropAsNewRow}
                dragRef={dragRef}
              />
            )}

            {/* ── Preview ── */}
            {activeTab === "preview" && (
              <div className="fb-preview-tab">
                {rows.length === 0 ? (
                  <div className="fb-config-empty">
                    <div className="fb-config-empty__icon">👁</div>
                    <p className="fb-config-empty__text">
                      Add fields in the Designer tab to preview your form
                    </p>
                  </div>
                ) : (
                  <div className="fb-preview-tab__wrap">
                    {/* Left: live interactive form */}
                    <div className="fb-preview-tab__form-col">
                      <div className="fb-preview-tab__badge">
                        👁 Preview — fill in the form and hit Submit to test validation
                      </div>
                      <div className="fb-preview-tab__paper">
                        <FormFields
                          key={buildPreviewKey(rows)}
                          formConfig={formConfig}
                          fieldTypes={resolvedFieldTypes}
                          onSubmit={handlePreviewSubmit}
                        />
                      </div>
                    </div>

                    {/* Right: submitted values or instructions */}
                    <div className="fb-preview-tab__result-col">
                      {previewResult ? (
                        <div className="fb-preview-result">
                          <div className="fb-preview-result__header">
                            <span>✅ Submitted successfully</span>
                            <span className="fb-preview-result__ts">{previewResult.ts}</span>
                          </div>
                          <p className="fb-preview-result__hint">
                            These are the values your <code>onSubmit</code> handler receives:
                          </p>
                          <pre className="fb-code-block fb-code-block--compact">
                            {JSON.stringify(previewResult.data, null, 2)}
                          </pre>
                          <button
                            type="button"
                            className="fb-btn fb-btn--ghost fb-preview-result__reset"
                            onClick={handlePreviewReset}
                          >
                            ↺ Reset &amp; Try Again
                          </button>
                        </div>
                      ) : (
                        <div className="fb-preview-hints">
                          <p className="fb-preview-hints__title">How Preview works</p>
                          <ul className="fb-preview-hints__list">
                            <li><span>✏️</span><span>Fill in the fields on the left</span></li>
                            <li><span>⚠️</span><span>Errors appear as you type (required, min/max length, pattern)</span></li>
                            <li><span>✅</span><span>Hit Submit — see the submitted JSON values here</span></li>
                            <li><span>↺</span><span>Reset to test again with different values</span></li>
                            <li><span>🎨</span><span>Switch to <strong>Designer</strong> to edit fields, then return to re-test</span></li>
                          </ul>
                          <div className="fb-preview-hints__tip">
                            <strong>Plug-and-play:</strong> copy the formConfig from the JSON tab and pass it to{" "}
                            <code>{"<FormFields onSubmit={handler} />"}</code>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── JSON Config ── */}
            {activeTab === "json" && (
              <div className="fb-json-tab">
                <div className="fb-json-tab__toolbar">
                  <p className="fb-json-tab__info">
                    Paste this <code>formConfig</code> into{" "}
                    <code>{"<FormFields formConfig={...} />"}</code> — plug-and-play.
                  </p>
                  <div className="fb-json-tab__actions">
                    <button type="button" className="fb-btn fb-btn--ghost" onClick={() => setActiveTab("designer")}>
                      ← Designer
                    </button>
                    <button
                      type="button"
                      className={`fb-btn ${copied ? "fb-btn--success" : "fb-btn--primary"}`}
                      onClick={handleCopy}
                      disabled={rows.length === 0}
                    >
                      {copied ? "✓ Copied!" : "⎘ Copy formConfig"}
                    </button>
                  </div>
                </div>
                {rows.length === 0 ? (
                  <div className="fb-config-empty fb-config-empty--fill">
                    <div className="fb-config-empty__icon">📋</div>
                    <p className="fb-config-empty__text">Add fields in the Designer tab first</p>
                  </div>
                ) : (
                  <pre className="fb-code-block">{jsonString}</pre>
                )}
              </div>
            )}
          </div>

          {/* Stats bar */}
          <div className="fb-stats-bar">
            <div className="fb-stats-bar__count">
              <span>Rows</span>
              <span className="fb-stats-badge">{rows.length}</span>
              <span className="fb-stats-bar__label">Fields</span>
              <span className="fb-stats-badge">{totalFields}</span>
              <span className="fb-stats-bar__label">Required</span>
              <span className="fb-stats-badge">{requiredCount}</span>
            </div>
            <div>
              {activeTab === "designer"
                ? selectedField
                  ? `✎ ${readOnly ? "Viewing" : "Editing"}: ${selectedField.label || selectedField.name}`
                  : readOnly
                  ? "Read-only mode — click any field to inspect its properties"
                  : "Click field to configure • Drag fields between rows • ⊕ adds to selected row"
                : activeTab === "preview"
                ? "Fill the form and submit to test — validation errors show live"
                : "Copy the formConfig and paste into <FormFields formConfig={...} />"}
            </div>
          </div>
        </div>

        {/* Right: Config Panel (hidden in preview/json) */}
        {activeTab === "designer" && (
          <FieldConfigPanel
            field={selectedField}
            fieldTypes={resolvedFieldTypes}
            onChange={(updated) => selected && updateField(selected.rowId, updated)}
            readOnly={readOnly}
            duplicateNames={duplicateNames}
            referenceTargets={referenceTargets}
            arrayItemTypes={arrayItemTypes}
          />
        )}
      </div>
    );
  }
);

FormBuilder.displayName = "FormBuilder";

export default FormBuilder;
