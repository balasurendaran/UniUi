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
  {
    type: "search",
    label: "Search",
    icon: "🔍",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.12)",
    group: "Text Inputs",
    defaults: {
      label: "Search",
      placeholder: "Search…",
      required: false,
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      span: true,
    },
  },
  {
    type: "currency",
    label: "Currency",
    icon: "💲",
    color: "#10b981",
    bg: "rgba(16,185,129,0.12)",
    group: "Text Inputs",
    defaults: {
      label: "Amount",
      placeholder: "0.00",
      currency: "$",
      required: false,
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      span: true,
    },
  },
  {
    type: "url",
    label: "URL",
    icon: "🔗",
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.12)",
    group: "Text Inputs",
    defaults: {
      label: "Website URL",
      placeholder: "https://example.com",
      required: false,
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      minMaxLength: true,
      span: true,
    },
  },
  {
    type: "slug",
    label: "Slug (URL key)",
    icon: "🔖",
    color: "#f97316",
    bg: "rgba(249,115,22,0.12)",
    group: "Text Inputs",
    defaults: {
      label: "Slug",
      placeholder: "my-url-slug",
      required: false,
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      minMaxLength: true,
      span: true,
    },
  },

  // ── Selection ─────────────────────────────────────────────
  {
    type: "select",
    label: "Select",
    icon: "📋",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.12)",
    group: "Selection",
    defaults: {
      label: "Select",
      placeholder: "Select an option",
      required: false,
      options: [
        { value: "option_1", label: "Option 1" },
        { value: "option_2", label: "Option 2" },
      ],
    },
    supports: {
      placeholder: true,
      options: true,
      span: true,
    },
  },
  {
    type: "multiSelect",
    label: "Multi-Select",
    icon: "🗂️",
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.12)",
    group: "Selection",
    defaults: {
      label: "Multi-Select",
      placeholder: "Select multiple options",
      required: false,
      options: [
        { value: "option_1", label: "Option 1" },
        { value: "option_2", label: "Option 2" },
      ],
    },
    supports: {
      placeholder: true,
      options: true,
      span: true,
    },
  },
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
  {
    type: "checkboxGroup",
    label: "Checkbox Group",
    icon: "☰",
    color: "#059669",
    bg: "rgba(5,150,105,0.12)",
    group: "Selection",
    defaults: {
      label: "Select Options",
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
    type: "radioCards",
    label: "Radio Cards",
    icon: "🪪",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.12)",
    group: "Selection",
    defaults: {
      label: "Choose Plan",
      required: false,
      options: [
        { value: "basic", label: "Basic", description: "For personal use" },
        { value: "pro", label: "Pro", description: "For growing teams" },
      ],
    },
    supports: {
      options: true,
      span: true,
    },
  },
  {
    type: "tagInput",
    label: "Tag Input",
    icon: "🏷️",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.12)",
    group: "Selection",
    defaults: {
      label: "Tags",
      placeholder: "Add tags…",
      required: false,
      options: [],
    },
    supports: {
      placeholder: true,
      defaultValue: true,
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
      placeholder: true,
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
      placeholder: true,
      span: true,
    },
  },
  {
    type: "dateTimePicker",
    label: "Date & Time",
    icon: "🗓️",
    color: "#ea580c",
    bg: "rgba(234,88,12,0.12)",
    group: "Date & Time",
    defaults: {
      label: "Date & Time",
      placeholder: "Pick date and time",
      required: false,
    },
    supports: {
      placeholder: true,
      span: true,
    },
  },
  {
    type: "dateRange",
    label: "Date Range",
    icon: "📆",
    color: "#d97706",
    bg: "rgba(217,119,6,0.12)",
    group: "Date & Time",
    defaults: {
      label: "Date Range",
      required: false,
    },
    supports: {
      span: true,
    },
  },

  // ── Advanced ──────────────────────────────────────────────
  {
    type: "slider",
    label: "Slider",
    icon: "🎚️",
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.12)",
    group: "Advanced",
    defaults: {
      label: "Slider",
      required: false,
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 50,
    },
    supports: {
      defaultValue: true,
      span: true,
    },
  },
  {
    type: "rating",
    label: "Rating",
    icon: "⭐",
    color: "#eab308",
    bg: "rgba(234,179,8,0.12)",
    group: "Advanced",
    defaults: {
      label: "Rating",
      required: false,
      count: 5,
      allowHalf: false,
      defaultValue: 0,
    },
    supports: {
      defaultValue: true,
      span: true,
    },
  },
  {
    type: "colorPicker",
    label: "Color Picker",
    icon: "🎨",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.12)",
    group: "Advanced",
    defaults: {
      label: "Color",
      required: false,
      defaultValue: "#7c3aed",
    },
    supports: {
      defaultValue: true,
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
    defaults: { label: "One-Time Password", length: 6, required: false },
    supports: {
      span: true,
    },
  },
  {
    type: "ipAddress",
    label: "IP Address",
    icon: "🌐",
    color: "#0284c7",
    bg: "rgba(2,132,199,0.12)",
    group: "Special",
    defaults: {
      label: "IP Address",
      placeholder: "192.168.1.1",
      version: "v4",
      required: false,
      validation: {
        pattern: {
          value: "^((25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(25[0-5]|2[0-4]\\d|1?\\d?\\d)$",
          message: "Enter a valid IPv4 address",
        },
      },
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      span: true,
    },
  },
  {
    type: "cardInput",
    label: "ATM / Card Number",
    icon: "💳",
    color: "#4f46e5",
    bg: "rgba(79,70,229,0.12)",
    group: "Special",
    defaults: {
      label: "Card Number",
      placeholder: "1234 5678 9012 3456",
      required: false,
      validation: {
        pattern: {
          value: "^(\\d{4} ){2,3}\\d{4,5}$",
          message: "Enter a valid card number",
        },
      },
    },
    supports: {
      placeholder: true,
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

  // ── Relations & Lists ─────────────────────────────────────
  {
    type: "reference",
    label: "Reference",
    icon: "↗️",
    color: "#db2777",
    bg: "rgba(219,39,119,0.12)",
    group: "Relations & Lists",
    defaults: {
      label: "Reference",
      placeholder: "Select linked item",
      required: false,
      to: "",
    },
    supports: {
      placeholder: true,
      referenceTarget: true,
      options: true,
      span: true,
    },
  },
  {
    type: "array",
    label: "Array (List)",
    icon: "🧱",
    color: "#ca8a04",
    bg: "rgba(202,138,4,0.12)",
    group: "Relations & Lists",
    defaults: {
      label: "Items List",
      placeholder: "Add items…",
      required: false,
      of: "string",
    },
    supports: {
      placeholder: true,
      defaultValue: true,
      arrayItemType: true,
      options: true,
      span: true,
    },
  },
];

/** Default groups ordered for palette display */
export const DEFAULT_FIELD_TYPES = FIELD_TYPES;

export const PALETTE_GROUPS = [
  "Text Inputs",
  "Selection",
  "Date & Time",
  "Advanced",
  "Special",
  "Relations & Lists",
];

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
