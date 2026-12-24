<p align="center">
  <img src="https://raw.githubusercontent.com/balasurendaran/UniUi/main/public/logo-banner.png" alt="UniUi Form Builder" height="80" />
</p>

[![npm version](https://img.shields.io/npm/v/uni-ui-form-builder?color=534AB7&label=npm)](https://www.npmjs.com/package/uni-ui-form-builder)
[![npm downloads](https://img.shields.io/npm/dm/uni-ui-form-builder?color=7F77DD)](https://www.npmjs.com/package/uni-ui-form-builder)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-534AB7?logo=github)](https://balasurendaran.github.io/UniUi/)
[![License: MIT](https://img.shields.io/badge/License-MIT-AFA9EC)](LICENSE)

> Build powerful, dynamic forms with **UniUi** — a React + Ant Design form builder library. Design, preview, and export a plug-and-play `formConfig` in minutes.

🔗 **[Live Demo →](https://balasurendaran.github.io/UniUi/)**&emsp;📦 **[npm →](https://www.npmjs.com/package/uni-ui-form-builder)**&emsp;⭐ **[GitHub →](https://github.com/balasurendaran/UniUi)**

---

## 🎨 Brand Color Palette

| Swatch | Name | Hex |
|--------|------|-----|
| ![#1A1A2E](https://placehold.co/18x18/1A1A2E/1A1A2E.png) | Navy (Background) | `#1A1A2E` |
| ![#534AB7](https://placehold.co/18x18/534AB7/534AB7.png) | Purple (Primary) | `#534AB7` |
| ![#7F77DD](https://placehold.co/18x18/7F77DD/7F77DD.png) | Light Purple (Accent) | `#7F77DD` |
| ![#AFA9EC](https://placehold.co/18x18/AFA9EC/AFA9EC.png) | Cursor Highlight | `#AFA9EC` |

---


## 🎨 Visual Form Builder (No-Code)

UniUi ships with a **SurveyJS-style visual Form Builder** — a full-screen, no-code editor to design, preview, and export forms in minutes.

### How to launch it

```jsx
import { FormBuilder } from 'uni-ui-form-builder';

export default function App() {
  return <FormBuilder />;   // full-screen 3-panel UI
}
```

Or with an export callback:
```jsx
<FormBuilder onExport={(formConfig) => console.log(formConfig)} />
```

---

### 🖼️ Screenshots

#### Empty state — 3-panel layout
![Form Builder empty state](./public/screenshots/fb-empty.png)

#### Designer tab — fields added as rows
![Fields added as rows](./public/screenshots/fb-fields.png)

#### Multi-field row — two fields side-by-side
![Multi-field row](./public/screenshots/fb-multirow.png)

#### Properties panel — configure selected field
![Properties panel](./public/screenshots/fb-properties.png)

#### JSON Config tab — copy-ready formConfig
![JSON Config tab](./public/screenshots/fb-json.png)

---

### Builder UI — 3 Panels

| Panel | What it does |
|---|---|
| **Left — Field Palette** | Click to add as new row · ⊕ adds to selected row |
| **Center — Designer tab** | Live form preview with row management and drag-and-drop |
| **Center — 👁 Preview tab** | Fully interactive form — fill, validate, see submitted values |
| **Center — JSON tab** | Generated `formConfig` with ⎘ Copy to Clipboard |
| **Right — Properties** | Configure label, name, placeholder, required, min/max, options, span |

---

### ✨ Feature Highlights

#### Multi-field rows — fields side by side
Each row can hold **multiple fields** displayed side-by-side. Column widths are auto-distributed evenly (based on the 24-column grid) and can be adjusted individually in the Properties panel.

- Click any palette tile → adds a **new row** with that field
- Click **⊕ Add Field to Row** in a row's toolbar → adds into the **same row**
- Use the **⊕ button** that appears next to each palette tile when a row is selected

#### Drag-and-drop reordering
Drag any field (using the **⠿ handle**) to:
- **Insert before** another field in the same row
- **Move to a different row** (drop on the row)
- **Create a new standalone row** — drop onto the dashed drop zone that appears between rows

#### 👁 Interactive Preview mode
Switch to the **Preview tab** to see and interact with the real form:
1. Fill in the actual fields (real validation fires live)
2. Required, min/max length, and pattern rules show error messages
3. Hit **Submit** — the submitted values appear on the right panel as JSON
4. Hit **↺ Reset** to test again with different values

```jsx
// The same onSubmit prop works in your production code:
<FormFields
  formConfig={formConfig}
  onSubmit={(data) => console.log(data)}  // receives the form values on submit
/>
```

#### Duplicate fields and rows
- **⧉ on a field** — duplicates it in the same row (with `_copy` suffix on name)
- **⧉ on a row toolbar** — duplicates the entire row (all fields) below it

---

### Workflow

1. **Add fields** — click tiles in the left palette  
2. **Multi-column rows** — hit ⊕ in a row's toolbar or the ⊕ next to a palette tile  
3. **Drag to rearrange** — drag fields between rows or reorder within a row  
4. **Configure** — click any field → edit properties on the right panel  
5. **Preview** — switch to 👁 Preview to fill the form and test validation  
6. **Export** — switch to `{ }` JSON Config, then hit **⎘ Copy formConfig**  
7. **Use it** — paste into your production code:

```jsx
import { FormFields } from 'uni-ui-form-builder';
const formConfig = { /* paste here */ };

<FormFields formConfig={formConfig} onSubmit={(data) => save(data)} />
```

---

### Supported Field Types (32 Built-In)

`DEFAULT_FIELD_TYPES` ships with **32 built-in field types** across 6 groups (plus schema aliases `string`, `boolean`, `date`, `image`, and `otp` in `<FormFields>`):

| Group | Types |
|---|---|
| **Text Inputs (9)** | `text`, `textArea`, `email`, `password`, `number`, `search`, `currency`, `url`, `slug` |
| **Selection (8)** | `select`, `multiSelect`, `dropdown`, `radio`, `checkbox`, `checkboxGroup`, `radioCards`, `tagInput` |
| **Date & Time (4)** | `datePicker`, `timePicker`, `dateTimePicker`, `dateRange` |
| **Advanced (3)** | `slider`, `rating`, `colorPicker` |
| **Special (6)** | `phoneInput`, `switch`, `otP` (alias `otp`), `ipAddress`, `cardInput`, `fileUpload` |
| **Relations & Lists (2)** | `reference` (`field.to`), `array` (`field.of`) |

> **Schema aliases in `<FormFields>`:** `string` → `text`, `boolean` → `checkbox`, `date` → `datePicker`, `image` → `fileUpload`, `otp` → `otP`. Unknown field types fall back to a plain text input instead of rendering nothing, and `field.description` is rendered once below every field.

---

### What's New in v1.2.1 & v1.3.0

- **32 built-in field types (`DEFAULT_FIELD_TYPES`)** — Added `search`, `currency`, `url`, `slug`, `select`, `multiSelect`, `checkboxGroup`, `radioCards`, `tagInput`, `dateTimePicker`, `dateRange`, `slider`, `rating`, `colorPicker`, `ipAddress` (IPv4/IPv6 with pattern validation), `cardInput` (auto-formatting + VISA/MC/AMEX/DISC/RuPay badge), `reference`, and `array`, and polished `UniUiOTP` (clean RHF binding, `length`/`mask`/`status`, no console spam).
- **Exported `DEFAULT_FIELD_TYPES`** — Extend or filter defaults safely when customizing the palette:
  ```tsx
  import { FormBuilder, DEFAULT_FIELD_TYPES } from 'uni-ui-form-builder';

  <FormBuilder fieldTypes={[...DEFAULT_FIELD_TYPES, ...myCustomTypes]} />
  ```
  *(Or pass `customFieldTypes={myCustomTypes}` to append/override without replacing the 32 built-in fields.)*
- **Interactive custom field types (`renderField`)** — Add `renderField` to any `FieldTypeDefinition` and pass `fieldTypes` or `customFieldTypes` to `<FormFields>` (automatically forwarded from `<FormBuilder>`'s Preview tab):
  ```tsx
  const customFieldTypes = [
    {
      type: 'badgeInput',
      label: 'Badge',
      group: 'Custom',
      renderField: ({ field, value, onChange, error, disabled }) => (
        <input
          name={field.name}
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          aria-invalid={Boolean(error)}
        />
      ),
    },
  ];

  <FormFields formConfig={formConfig} customFieldTypes={customFieldTypes} />
  ```
- **Preview tab & `<FormFields>` fixes** — Removed redundant `...register(undefined, undefined)` spread inside `<Controller>`, normalized JSON-safe string regex `validation.pattern` rules into `RegExp`, synced Preview tab remounts on field property changes (`name`, `type`, `defaultValue`, `options`, `required`, `readOnly`, `to`, `of`, `validation`), wired `<FormProvider {...formMethods}>` for `fileUpload`/`image`, and moved `PreviewValues` styles to CSS variables (`--fb-code-bg`, `--fb-code-text`, `--fb-border`, `--fb-radius-md`, `--fb-font-mono`).

---

### Host Integration, Edit Mode, Custom Types & Theming (v1.2.0)

`<FormBuilder>` supports both **Create** and **Edit** workflows, read-only viewing, custom field types, host UI controls, imperative refs, field-level CSS hooks, CSS variable theming, and full TypeScript declarations (`dist/index.d.ts`).

#### Edit mode (`initialConfig`), live updates (`onChange`), and imperative ref

```tsx
import { useRef, useState } from 'react';
import { FormBuilder, type FormBuilderRef, type FormConfig } from 'uni-ui-form-builder';
import 'uni-ui-form-builder/style.css';

export function SchemaEditor({ existingConfig }: { existingConfig: FormConfig }) {
  const builderRef = useRef<FormBuilderRef>(null);
  const [dirty, setDirty] = useState(false);

  const handleSave = () => {
    const latest = builderRef.current?.getConfig();
    if (latest) {
      console.log('Saving schema:', latest);
      setDirty(false);
    }
  };

  return (
    <>
      <button onClick={handleSave} disabled={!dirty}>Save Schema</button>
      <FormBuilder
        ref={builderRef}
        initialConfig={existingConfig}
        onChange={() => setDirty(true)}
        hideTopBar
        hideExportButton
        hideClearAll
        switchToJsonOnExport={false}
        onConfirmClear={async () => window.confirm('Discard all fields?')}
      />
    </>
  );
}
```

#### Read-only mode (`readOnly`)

Disable palette additions, drag-and-drop, property editing, duplicate, move, delete, and clear actions while still allowing users to inspect fields, preview the form, and copy JSON:

```tsx
<FormBuilder initialConfig={existingConfig} readOnly />
```

#### Custom field types (`customFieldTypes` / `fieldTypes`)

Append custom types (or replace the default palette with `fieldTypes`), including first-class support for `reference` (`field.to`), `array` (`field.of`), and custom config/preview renderers:

```tsx
const customFieldTypes = [
  {
    type: 'slug',
    label: 'Slug',
    icon: '🔗',
    group: 'Content',
    defaults: { label: 'Slug', placeholder: 'my-page-slug' },
    supports: { placeholder: true, minMaxLength: true, span: true },
  },
  {
    type: 'reference',
    label: 'Reference',
    icon: '📎',
    group: 'Content',
    defaults: { label: 'Linked Entry' },
    supports: { referenceTarget: true, span: true },
  },
  {
    type: 'array',
    label: 'Array / List',
    icon: '📚',
    group: 'Content',
    defaults: { label: 'Items', of: 'string' },
    supports: { arrayItemType: true, span: true },
  },
];

<FormBuilder
  customFieldTypes={customFieldTypes}
  referenceTargets={[
    { value: 'author', label: 'Author' },
    { value: 'category', label: 'Category' },
  ]}
  arrayItemTypes={[
    { value: 'string', label: 'String' },
    { value: 'slug', label: 'Slug' },
    { value: 'image', label: 'Image' },
  ]}
/>
```

#### Field-level CSS classes & semantic attributes

Setting **Class Name** (`field.className`) in the Properties panel applies it to both:
- `.fb-preview-field` in the Designer canvas
- `.field-group-col` in Preview and `<FormFields>`

Both wrappers also expose `data-field-type={field.type}` and `data-field-name={field.name}`. You can optionally set `inputClassName` on a field config to style the underlying input control directly.

```css
.field-group-col.highlight-field,
.fb-preview-field[data-field-type="slug"] {
  border-left: 3px solid var(--fb-accent);
  padding-left: 12px;
}
```

#### Theming with CSS custom properties (`--fb-*`)

Override variables on `:root` or `.fb-root` to match your host app theme without `!important`:

```css
.fb-root {
  --fb-bg: #f8fafc;
  --fb-surface: #ffffff;
  --fb-surface-hover: #f1f5f9;
  --fb-border: #e2e8f0;
  --fb-border-strong: #cbd5e1;
  --fb-text: #0f172a;
  --fb-text-muted: #475569;
  --fb-text-faint: #64748b;
  --fb-accent: #2563eb;
  --fb-accent-soft: rgba(37, 99, 235, 0.1);
  --fb-accent-border: #93c5fd;
  --fb-danger: #dc2626;
  --fb-font-sans: 'Inter', system-ui, sans-serif;
  --fb-font-mono: 'JetBrains Mono', monospace;
  --fb-radius: 8px;
}
```

#### Standalone Form & Input Controls (Untitled UI-inspired, Ant Design v5)

Eight additional `UniUi*` form control wrappers are exported as standalone library components and wired directly into `<FormBuilder>` and `<FormFields>` with shared `--uni-*` CSS custom properties and zero extra dependencies:

| Component | Based on | Highlights |
|---|---|---|
| `UniUiSelect` | `antd` `Select` | Searchable combobox, single/multiple/tags mode, normalizes `{ value }` and `{ key }` options |
| `UniUiSlider` | `antd` `Slider` | Single or range slider, live value readout, custom `formatValue` |
| `UniUiTagInput` | `antd` `Select` (`tags`) + `Tag` | Pill chips with close button, comma token separator, autocomplete suggestions |
| `UniUiRating` | `antd` `Rate` | Star rating with `allowHalf`, custom `count`, optional numeric readout |
| `UniUiTextArea` | `antd` `Input.TextArea` | Dedicated multi-line input with `label`, `hint`, `error`, `showCount`, `autoSize` |
| `UniUiColorPicker` | `antd` `ColorPicker` | Color picker with `format`, `showText`, `presets`, and error state |
| `UniUiIpAddress` | `antd` `Input` | IPv4 / IPv6 / both (`version`), prefix badge, whitespace stripping, monospace font |
| `UniUiCardInput` | `antd` `Input` | Auto-formatted card input (AMEX 15 / standard 16), live network badge (`VISA`, `MC`, `AMEX`, `DISC`, `RuPay`) |

```tsx
import {
  UniUiSelect,
  UniUiSlider,
  UniUiTagInput,
  UniUiRating,
  UniUiTextArea,
  UniUiColorPicker,
  UniUiIpAddress,
  UniUiCardInput,
  UniUiOTP,
} from 'uni-ui-form-builder';
import 'uni-ui-form-builder/style.css';

<UniUiSelect
  label="Category"
  required
  options={[
    { value: 'design', label: 'Design' },
    { value: 'engineering', label: 'Engineering' },
  ]}
  hint="Choose a primary category"
/>

<UniUiSlider label="Budget" range min={0} max={1000} formatValue={(v) => `$${v}`} />
<UniUiTagInput label="Tags" options={['react', 'antd', 'ui']} placeholder="Add tags…" />
<UniUiRating label="Confidence" allowHalf showValue />
<UniUiTextArea label="Summary" rows={4} showCount maxLength={300} />
<UniUiColorPicker label="Brand Color" defaultValue="#7c3aed" />
<UniUiIpAddress label="Server IP" version="v4" placeholder="192.168.1.1" />
<UniUiCardInput label="Card Number" placeholder="1234 5678 9012 3456" />
<UniUiOTP length={6} />
```

Override `--uni-label-color`, `--uni-hint-color`, `--uni-error-color`, `--uni-tag-bg`, `--uni-tag-color`, or `--uni-tag-border` on `:root` or a parent wrapper to match your app theme.

---


## 📦 Installation

```bash
# Install the package
npm install uni-ui-form-builder

# Or clone and run locally
git clone https://github.com/balasurendaran/UniUi.git
cd UniUi
npm install
npm run dev
```

**Peer dependencies required:**

```bash
npm install react react-dom antd react-hook-form
```

---

## ⚡ Quick Start

```jsx
import { FormBuilder } from 'uni-ui-form-builder';

const schema = [
  {
    type: 'text',
    name: 'full_name',
    label: 'Full Name',
    placeholder: 'Enter your name',
    required: true,
  },
  {
    type: 'email',
    name: 'email',
    label: 'Email Address',
    required: true,
  },
  {
    type: 'phone',
    name: 'phone',
    label: 'Phone Number',
  },
];

function MyForm() {
  const handleSubmit = (data) => {
    console.log('Form data:', data);
  };

  return (
    <FormBuilder
      schema={schema}
      onSubmit={handleSubmit}
    />
  );
}
```

---

## 🧩 Core Concepts

UniUi uses a **JSON schema** to define forms. Each field in the schema is an object with:

| Property | Type | Description |
|---|---|---|
| `type` | `string` | The field type (see below) |
| `name` | `string` | Unique field identifier / key in submitted data |
| `label` | `string` | Display label shown above the field |
| `placeholder` | `string` | Placeholder text inside the input |
| `required` | `boolean` | Whether the field is mandatory |
| `disabled` | `boolean` | Render field in disabled state |
| `defaultValue` | `any` | Pre-fill value on load |
| `rules` | `array` | Validation rules (react-hook-form compatible) |
| `options` | `array` | For select/radio/checkbox fields: `[{ label, value }]` |

---

## 🗂️ Supported Field Types

### Text Inputs

```jsx
// Single-line text
{ type: 'text', name: 'username', label: 'Username' }

// Multi-line textarea
{ type: 'textarea', name: 'bio', label: 'Bio', rows: 4 }

// Email
{ type: 'email', name: 'email', label: 'Email' }

// Password
{ type: 'password', name: 'password', label: 'Password' }

// Number
{ type: 'number', name: 'age', label: 'Age', min: 0, max: 120 }
```

### Phone Input

UniUi uses `antd-phone-input` for international phone number support with country code selection:

```jsx
{
  type: 'phone',
  name: 'contact_number',
  label: 'Phone Number',
  enableSearch: true,    // allow searching country codes
  country: 'in',         // default country (ISO 2-letter code)
}
```

### Selection Fields

```jsx
// Dropdown select
{
  type: 'select',
  name: 'country',
  label: 'Country',
  options: [
    { label: 'India', value: 'IN' },
    { label: 'USA',   value: 'US' },
  ],
  mode: 'single', // or 'multiple' for multi-select
}

// Radio group
{
  type: 'radio',
  name: 'gender',
  label: 'Gender',
  options: [
    { label: 'Male',   value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other',  value: 'other' },
  ],
}

// Checkbox group
{
  type: 'checkbox',
  name: 'interests',
  label: 'Interests',
  options: [
    { label: 'Sports',  value: 'sports' },
    { label: 'Music',   value: 'music' },
    { label: 'Travel',  value: 'travel' },
  ],
}

// Single toggle checkbox
{
  type: 'checkbox-single',
  name: 'agree_terms',
  label: 'I agree to the Terms & Conditions',
}
```

### Date & Time

```jsx
// Date picker
{
  type: 'date',
  name: 'dob',
  label: 'Date of Birth',
  format: 'DD/MM/YYYY',
}

// Date range
{
  type: 'date-range',
  name: 'travel_dates',
  label: 'Travel Period',
}
```

### Media Upload (Cloudinary)

UniUi integrates with Cloudinary for media uploads via `@cloudinary/react`:

```jsx
{
  type: 'image-upload',
  name: 'profile_photo',
  label: 'Profile Photo',
  cloudinaryConfig: {
    cloudName: 'your-cloud-name',
    uploadPreset: 'your-upload-preset',
  },
  maxFileSize: 5,    // MB
  accept: ['image/jpeg', 'image/png'],
}
```

### Toggle / Switch

```jsx
{
  type: 'switch',
  name: 'notifications',
  label: 'Enable Notifications',
  defaultValue: true,
}
```

---

## ✅ Validation

UniUi is backed by **react-hook-form**. Validation rules follow its API:

```jsx
{
  type: 'text',
  name: 'username',
  label: 'Username',
  rules: {
    required: 'Username is required',
    minLength: { value: 3, message: 'At least 3 characters' },
    maxLength: { value: 20, message: 'At most 20 characters' },
    pattern: {
      value: /^[a-zA-Z0-9_]+$/,
      message: 'Only letters, numbers, and underscores',
    },
  },
}

// Email validation
{
  type: 'email',
  name: 'email',
  rules: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Invalid email format',
    },
  },
}
```

---

## 🎨 Layout & Sections

Group fields into sections or arrange them in columns:

```jsx
const schema = [
  {
    type: 'section',
    title: 'Personal Information',
    fields: [
      { type: 'text',  name: 'first_name', label: 'First Name', colSpan: 12 },
      { type: 'text',  name: 'last_name',  label: 'Last Name',  colSpan: 12 },
      { type: 'email', name: 'email',      label: 'Email',      colSpan: 24 },
    ],
  },
  {
    type: 'section',
    title: 'Contact Details',
    fields: [
      { type: 'phone', name: 'phone', label: 'Phone', colSpan: 24 },
    ],
  },
];
```

`colSpan` follows Ant Design's 24-column grid system (e.g. `12` = half-width, `24` = full-width).

---

## 📤 Handling Form Submission

```jsx
function SurveyForm() {
  const handleSubmit = (formData) => {
    // formData is a plain object keyed by field `name`
    // e.g. { full_name: 'Suren', email: 'suren@example.com' }
    fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const handleError = (errors) => {
    console.error('Validation errors:', errors);
  };

  return (
    <FormBuilder
      schema={schema}
      onSubmit={handleSubmit}
      onError={handleError}
      submitLabel="Submit Survey"   // customise button text
    />
  );
}
```

---

## 🔄 Controlled / Pre-filled Forms

```jsx
<FormBuilder
  schema={schema}
  defaultValues={{
    full_name: 'Suren',
    country: 'IN',
    notifications: true,
  }}
  onSubmit={handleSubmit}
/>
```

---

## 📋 Full Example — Contact Form

```jsx
import { FormBuilder } from 'uni-ui-form-builder';

const surveySchema = [
  {
    type: 'section',
    title: '👤 About You',
    fields: [
      { type: 'text',  name: 'name',  label: 'Full Name',  required: true, colSpan: 12 },
      { type: 'email', name: 'email', label: 'Email',      required: true, colSpan: 12 },
      { type: 'phone', name: 'phone', label: 'Phone',      colSpan: 24 },
    ],
  },
  {
    type: 'section',
    title: '📝 Your Feedback',
    fields: [
      {
        type: 'radio',
        name: 'rating',
        label: 'How satisfied are you?',
        options: [
          { label: '⭐ Poor',      value: 1 },
          { label: '⭐⭐ Fair',    value: 2 },
          { label: '⭐⭐⭐ Good',  value: 3 },
          { label: '⭐⭐⭐⭐ Great', value: 4 },
          { label: '⭐⭐⭐⭐⭐ Excellent', value: 5 },
        ],
      },
      {
        type: 'textarea',
        name: 'comments',
        label: 'Additional Comments',
        rows: 5,
        placeholder: 'Tell us more...',
      },
    ],
  },
  {
    type: 'section',
    title: '📎 Attachments',
    fields: [
      {
        type: 'image-upload',
        name: 'screenshot',
        label: 'Upload Screenshot (optional)',
        cloudinaryConfig: {
          cloudName: 'YOUR_CLOUD_NAME',
          uploadPreset: 'YOUR_PRESET',
        },
      },
    ],
  },
];

export default function FeedbackSurvey() {
  return (
    <FormBuilder
      schema={surveySchema}
      onSubmit={(data) => console.log(data)}
      submitLabel="Submit Feedback"
    />
  );
}
```

---

## 🚧 Remaining Roadmap

Many previously planned fields (Slider, Rating, Searchable Select, Multi-Select, Color Picker, Time Picker, Date & Time, Date Range, Tag Input, URL, Slug, IP Address, ATM/Card Number, Currency, Checkbox Group, Radio Cards, OTP, Reference, and Array) are now built in. Remaining opportunities for contribution:

### 🔴 High Priority

| Missing Field / Feature | Description | SurveyJS Equivalent |
|---|---|---|
| **Rich Text Editor** | WYSIWYG for formatted text answers (e.g. TipTap via `customFieldTypes`) | `comment` with HTML |
| **Signature Pad** | Draw/capture signature | `signaturepad` |
| **Multi-step / Wizard** | Paginated multi-page forms | `pages` array |
| **Conditional Logic** | Show/hide fields based on other answers | `visibleIf` |

### 🟡 Medium Priority (Quality-of-Life)

| Missing Field | Description |
|---|---|
| **Numeric Rating (NPS)** | 0–10 Net Promoter Score scale |
| **Address Block** | Composite field: street, city, state, zip, country |
| **Ranking / Drag-to-sort** | Drag items to rank them in order |
| **Matrix / Grid Question** | Rows of radio/checkbox in a table layout |

### 🟢 Lower Priority (Advanced / Nice-to-Have)

| Missing Field | Description |
|---|---|
| **QR / Barcode Scanner** | Capture via camera on mobile |
| **Location / Map Picker** | Drop a pin on a map |
| **Captcha** | reCAPTCHA / hCaptcha block |
| **Hidden Field** | Non-visible field to pass metadata |
| **Calculated Field** | Auto-computed from other field values |
| **Multi-file Upload** | Upload multiple files at once |

---

## 🛠️ Contribution Guide

We welcome contributions! Please follow these steps:

### 1. Fork & Clone

- Fork the repository on GitHub.
- Clone your fork locally.

### 2. Create a Branch

```sh
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes

- Follow the existing code style.
- Add or update tests if needed.
- Update documentation if you add new features.

### 4. Adding a New Field Type

1. Create a new component in `src/components/<field-name>/` (or wrapper in `src/components/form-fields/fields/<field-name>-field.jsx`)
2. Add its palette metadata to `FIELD_TYPES` in `src/components/form-builder/field-types.js`
3. Register its runtime renderer in `src/components/form-fields/field-mapper.js` (and `BUILTIN_WRAPPER_TYPES` in `src/components/form-fields/form-fields.jsx` if needed)
4. Add a Designer canvas preview in `src/components/form-builder/form-canvas.jsx`
5. Export any standalone component from `src/index.js` and declare types in `src/index.d.ts`

### 5. Lint & Build

```sh
npm run lint
npm run build
```

### 6. Commit & Push

```sh
git add .
git commit -m "Describe your changes"
git push origin feature/your-feature-name
```

### 7. Create a Pull Request

- Go to your fork on GitHub and open a Pull Request to the `main` branch.

---

## ✅ Contribution Checklist

- [ ] Code builds and runs locally (`npm run dev` and `npm run build`)
- [ ] Lint passes (`npm run lint`)
- [ ] All tests pass (if applicable)
- [ ] Documentation updated (if needed)
- [ ] No sensitive data or secrets committed
- [ ] PR description clearly explains the change

---

## 📦 Publishing Checklist (for maintainers)

- [ ] Update version in `package.json`
- [ ] Build the project (`npm run build`)
- [ ] Check `dist` folder for correct output
- [ ] Run `npm publish --access public`
- [ ] Tag the release on GitHub

---

## 🚀 Deploying the Live Demo

The live demo is hosted on **GitHub Pages** at:
👉 **https://balasurendaran.github.io/UniUi/**

To update the demo after making changes:

```bash
npm run deploy
```

This builds the app with `vite.config.demo.js` (base: `/UniUi/`) and pushes to the `gh-pages` branch automatically.

> **First-time setup:** Go to your repo → **Settings → Pages → Source → branch: `gh-pages` / root** → Save.

---

## 🔗 Resources

- [Ant Design Components](https://ant.design/components/overview)
- [react-hook-form Docs](https://react-hook-form.com/)
- [antd-phone-input](https://www.npmjs.com/package/antd-phone-input)
- [Cloudinary React SDK](https://cloudinary.com/documentation/react_integration)
- [Flowbite Icons](https://flowbite.com/icons/)

---

## 🤝 Code of Conduct

Please be respectful and considerate in all interactions.

---

## 📄 License

MIT © Bala Surendaran
