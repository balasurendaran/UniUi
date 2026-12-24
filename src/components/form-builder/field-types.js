/**
 * Registry of all field types available in the Form Builder palette.
 * Each entry defines how the field looks in the palette and its default config.
 */
export const FIELD_TYPES = [
  // ── Text Inputs ──────────────────────────────────────────
  {
    type: "text",
    label: "Text",
    icon: "📝",
    color: "#6c72ff",
    bg: "rgba(108,114,255,0.12)",
    group: "Text Inputs",
    defaults: { label: "Text Field", placeholder: "Enter text", required: false },
    supports: {
      placeholder: true,
      defaultValue: true,
      minMaxLength: true,
      span: true,
    },
  },
  {
    type: "textArea",
    label: "Textarea",
    icon: "🗒️",
    color: "#6c72ff",
    bg: "rgba(108,114,255,0.12)",
    group: "Text Inputs",
    defaults: { label: "Textarea", placeholder: "Enter description", required: false, rows: 4 },
    supports: {
      placeholder: true,
      defaultValue: true,
      minMaxLength: true,
      rows: true,
      span: true,
    },
  },
  {
    type: "email",
    label: "Email",
    icon: "✉️",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    group: "Text Inputs",
    defaults: {
      label: "Email Address",
      placeholder: "your@email.com",
      required: false,
      validation: {
        pattern: { value: "/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$/i", message: "Invalid email address" },
      },
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      minMaxLength: true,
      span: true,
    },
  },
  {
    type: "password",
    label: "Password",
    icon: "🔒",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.12)",
    group: "Text Inputs",
    defaults: { label: "Password", placeholder: "Enter password", required: false },
    supports: {
      placeholder: true,
      minMaxLength: true,
      span: true,
    },
  },
  {
    type: "number",
    label: "Number",
    icon: "#️⃣",
    color: "#14b8a6",
    bg: "rgba(20,184,166,0.12)",
    group: "Text Inputs",
    defaults: { label: "Number", placeholder: "0", required: false },
    supports: {
      placeholder: true,
      defaultValue: true,
      minMaxLength: true,
      span: true,
    },
  },

  // ── Selection ─────────────────────────────────────────────
  {
    type: "dropdown",
    label: "Dropdown",
    icon: "🔽",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.12)",
    group: "Selection",
    defaults: {
      label: "Select Option",
      required: false,
      options: [
        { key: "option_1", label: "Option 1" },
        { key: "option_2", label: "Option 2" },
      ],
    },
    supports: {
      placeholder: true,
      options: true,
      span: true,
    },
  },
  {
    type: "radio",
    label: "Radio Group",
    icon: "⭕",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.12)",
    group: "Selection",
    defaults: {
      label: "Choose One",
      required: false,
      options: [
        { value: "option_1", label: "Option 1" },
        { value: "option_2", label: "Option 2" },
      ],
    },
    supports: {
      options: true,
      span: true,
    },
  },
  {
    type: "checkbox",
    label: "Checkbox",
    icon: "☑️",
    color: "#10b981",
    bg: "rgba(16,185,129,0.12)",
    group: "Selection",
    defaults: { label: "Agreement", required: false },
    supports: {
      options: true,
      span: true,
    },
  },

  // ── Date & Time ───────────────────────────────────────────
  {
    type: "datePicker",
    label: "Date Picker",
    icon: "📅",
    color: "#f97316",
    bg: "rgba(249,115,22,0.12)",
    group: "Date & Time",
    defaults: { label: "Select Date", placeholder: "Pick a date", required: false },
    supports: {
      span: true,
    },
  },
  {
    type: "timePicker",
    label: "Time Picker",
    icon: "🕐",
    color: "#f97316",
    bg: "rgba(249,115,22,0.12)",
    group: "Date & Time",
    defaults: { label: "Select Time", placeholder: "Pick a time", required: false },
    supports: {
      span: true,
    },
  },

  // ── Special ───────────────────────────────────────────────
  {
    type: "phoneInput",
    label: "Phone Number",
    icon: "📞",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
    group: "Special",
    defaults: { label: "Phone Number", placeholder: "Enter phone", required: false },
    supports: {
      placeholder: true,
      span: true,
    },
  },
  {
    type: "switch",
    label: "Toggle Switch",
    icon: "🔀",
    color: "#84cc16",
    bg: "rgba(132,204,22,0.12)",
    group: "Special",
    defaults: { label: "Enable Feature", required: false, defaultValue: false },
    supports: {
      span: true,
    },
  },
  {
    type: "otP",
    label: "OTP Input",
    icon: "🔢",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.12)",
    group: "Special",
    defaults: { label: "One-Time Password", required: false },
    supports: {
      span: true,
    },
  },
  {
    type: "fileUpload",
    label: "File Upload",
    icon: "📎",
    color: "#64748b",
    bg: "rgba(100,116,139,0.12)",
    group: "Special",
    defaults: { label: "Upload File", required: false, dragger: false },
    supports: {
      span: true,
    },
  },
];

/** Default groups ordered for palette display */
export const DEFAULT_FIELD_TYPES = FIELD_TYPES;

export const PALETTE_GROUPS = ["Text Inputs", "Selection", "Date & Time", "Special"];

/** Default item type options for `array` fields (`field.of`) */
export const DEFAULT_ARRAY_ITEM_TYPES = [
  { value: "string", label: "String" },
  { value: "slug", label: "Slug" },
  { value: "number", label: "Number" },
  { value: "date", label: "Date" },
  { value: "boolean", label: "Boolean" },
  { value: "text", label: "Text" },
  { value: "image", label: "Image" },
];

/**
 * Resolve the effective field types list from optional `fieldTypes` override
 * and optional `customFieldTypes` appended entries.
 */
export const resolveFieldTypes = (fieldTypes, customFieldTypes) => {
  const base = Array.isArray(fieldTypes) ? [...fieldTypes] : [...FIELD_TYPES];
  if (!Array.isArray(customFieldTypes) || customFieldTypes.length === 0) {
    return base;
  }
  const merged = [...base];
  for (const custom of customFieldTypes) {
    if (!custom?.type) continue;
    const existingIdx = merged.findIndex((item) => item.type === custom.type);
    if (existingIdx >= 0) {
      merged[existingIdx] = { ...merged[existingIdx], ...custom };
    } else {
      merged.push(custom);
    }
  }
  return merged;
};

/** Derive ordered group names from a resolved list of field types */
export const getPaletteGroups = (types = FIELD_TYPES) => {
  const present = new Set(types.map((t) => t.group || "Custom"));
  const ordered = PALETTE_GROUPS.filter((g) => present.has(g));
  for (const t of types) {
    const g = t.group || "Custom";
    if (!ordered.includes(g)) ordered.push(g);
  }
  return ordered;
};

/** Look up a field type definition by its type string */
export const getFieldType = (type, types = FIELD_TYPES) =>
  types.find((f) => f.type === type);

/** Convert a human label into a valid field key (slug) */
export const slugifyFieldName = (label) => {
  if (!label || typeof label !== "string") return "";
  let slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!slug) return "";
  if (/^\d/.test(slug)) {
    slug = `f_${slug}`;
  }
  return slug;
};

/** Valid field key pattern */
export const FIELD_NAME_REGEX = /^[a-zA-Z_][a-zA-Z0-9_-]*$/;
