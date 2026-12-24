import type { CSSProperties, ForwardRefExoticComponent, ReactNode, RefAttributes, ComponentType } from "react";
import type { Control } from "react-hook-form";

export interface FieldValidationRule<T = number | RegExp | string> {
  value: T;
  message: string;
}

export interface FieldValidation {
  required?: string | boolean;
  minLength?: FieldValidationRule<number>;
  maxLength?: FieldValidationRule<number>;
  min?: FieldValidationRule<number>;
  max?: FieldValidationRule<number>;
  pattern?: FieldValidationRule<RegExp | string>;
  validate?: (value: unknown) => boolean | string | Promise<boolean | string>;
  [key: string]: unknown;
}

export interface FieldOption {
  label: string;
  value?: string | number;
  key?: string;
  disabled?: boolean;
  danger?: boolean;
  [key: string]: unknown;
}

export interface FieldConfig {
  type: string;
  name: string;
  label?: string;
  placeholder?: string;
  description?: string;
  defaultValue?: unknown;
  required?: boolean;
  readOnly?: boolean;
  className?: string;
  inputClassName?: string;
  span?: number;
  rows?: number;
  size?: "small" | "middle" | "large";
  options?: FieldOption[];
  validation?: FieldValidation;
  /** Target content type for `reference` fields. */
  to?: string;
  /** Allowed item type for `array` fields. */
  of?: string;
  min?: number;
  max?: number;
  step?: number;
  range?: boolean;
  count?: number;
  allowHalf?: boolean;
  format?: "rgb" | "hex" | "hsb";
  version?: "v4" | "v6" | "both";
  currency?: string;
  length?: number;
  mask?: boolean | string;
  dragger?: boolean;
  handleCustomRequest?: (file: unknown, successMessage?: string) => unknown;
  [key: string]: unknown;
}

export interface FieldGroup {
  key?: string;
  _id?: string;
  actions?: Record<string, unknown>[];
  fields: FieldConfig[];
  [key: string]: unknown;
}

export interface FormSection {
  key: string;
  title?: string;
  visible?: boolean | ((values: Record<string, unknown>) => boolean);
  className?: string;
  description?: string;
  actions?: Record<string, unknown>[];
  fieldGroups: FieldGroup[];
  [key: string]: unknown;
}

export interface SubmitButtonConfig {
  children?: ReactNode;
  type?: "primary" | "default" | "dashed" | "link" | "text" | "submit";
  className?: string;
  readOnly?: boolean;
  disabled?: boolean | ((values: Record<string, unknown>) => boolean);
  style?: CSSProperties;
  [key: string]: unknown;
}

export interface PreviewValuesConfig {
  visible?: boolean;
  title?: string;
  className?: string;
  readOnly?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
}

export interface FormConfig {
  sections: FormSection[];
  submitButton?: SubmitButtonConfig;
  previewValues?: PreviewValuesConfig;
  [key: string]: unknown;
}

export interface FieldTypeSupports {
  placeholder?: boolean;
  defaultValue?: boolean;
  options?: boolean;
  minMaxLength?: boolean;
  rows?: boolean;
  referenceTarget?: boolean;
  arrayItemType?: boolean;
  span?: boolean;
}

export interface FieldTypeDefinition {
  type: string;
  label: string;
  icon?: ReactNode;
  color?: string;
  bg?: string;
  group: string;
  defaults?: Partial<FieldConfig>;
  /** Controls which extra property editors appear in the Properties panel. */
  supports?: FieldTypeSupports;
  /** Optional custom properties rendered inside the Properties panel. */
  renderConfig?: (field: FieldConfig, update: (patch: Partial<FieldConfig>) => void) => ReactNode;
  /** Optional custom preview inside the Designer canvas. */
  renderPreview?: (field: FieldConfig) => ReactNode;
  /** Optional interactive renderer used in Preview tab and `<FormFields />`. */
  renderField?: (props: {
    field: FieldConfig;
    control: Control<Record<string, unknown>>;
    value: unknown;
    onChange: (value: unknown) => void;
    error?: { message?: string };
    disabled?: boolean;
  }) => ReactNode;
}

export interface SelectOptionItem {
  value: string;
  label?: string;
}

export interface FormBuilderProps {
  /** Called when the user clicks the internal export button (or imperative export). */
  onExport?: (formConfig: FormConfig) => void;

  /**
   * Hydrate the builder with an existing formConfig (for Edit screens).
   * - Populates rows/fieldGroups and formMeta (sectionTitle, description, submitLabel, sectionClass).
   * - Auto-generates internal `_id` values for any row/field missing one.
   * - Supports both `row.key` and `row._id`.
   */
  initialConfig?: FormConfig;

  /**
   * Fires whenever rows, fields, or form metadata change so host apps can manage
   * Save buttons, dirty state, and validation without clicking hidden DOM buttons.
   */
  onChange?: (formConfig: FormConfig) => void;

  /**
   * View-only mode (e.g. viewer/contributor roles).
   * Disables palette add, drag-and-drop, field editing, duplicate, delete, and clear actions.
   */
  readOnly?: boolean;

  /** Override the default palette field types (filter, reorder, or add custom types). */
  fieldTypes?: FieldTypeDefinition[];

  /** Additional custom field types appended to the default palette. */
  customFieldTypes?: FieldTypeDefinition[];

  /** Optional host UI controls (removes the need to hide elements via CSS). */
  hideTopBar?: boolean;
  hideExportButton?: boolean;
  hideClearAll?: boolean;
  exportLabel?: string;

  /**
   * Optional tab behavior on export.
   * Default: `true` (switches to the JSON tab). Set to `false` to stay on the current tab.
   */
  switchToJsonOnExport?: boolean;

  /** Replace `window.confirm` on "Clear all" with a host-controlled callback/dialog. */
  onConfirmClear?: () => boolean | Promise<boolean>;

  /** Optional list of target options for `reference` fields (`to` property). */
  referenceTargets?: SelectOptionItem[];

  /** Optional list of allowed item types for `array` fields (`of` property). */
  arrayItemTypes?: SelectOptionItem[];
}

export interface FormBuilderRef {
  getConfig: () => FormConfig;
  reset: (config?: FormConfig) => void;
  clear: () => void;
  setActiveTab: (tab: "designer" | "preview" | "json") => void;
}

export interface FormFieldsProps {
  formConfig: FormConfig;
  onSubmit?: (data: Record<string, unknown>) => void | Promise<void>;
  /** Override the default field types (enables custom `renderField` handlers). */
  fieldTypes?: FieldTypeDefinition[];
  /** Additional custom field types appended to the defaults. */
  customFieldTypes?: FieldTypeDefinition[];
}

export declare const FormBuilder: ForwardRefExoticComponent<
  FormBuilderProps & RefAttributes<FormBuilderRef>
>;
export declare const FormFields: ComponentType<FormFieldsProps>;

export declare const UniUiButton: ComponentType<Record<string, unknown>>;
export declare const UniUiInput: ComponentType<Record<string, unknown>>;
export declare const UniUiFileUpload: ComponentType<Record<string, unknown>>;
export declare const UniUiSwitch: ComponentType<Record<string, unknown>>;
export declare const UniUiRadio: ComponentType<Record<string, unknown>>;
export declare const UniUiDropdown: ComponentType<Record<string, unknown>>;
export declare const UniUiDatePicker: ComponentType<Record<string, unknown>>;
export declare const UniUiTimePicker: ComponentType<Record<string, unknown>>;
export declare const UniUiPhoneInput: ComponentType<Record<string, unknown>>;
export declare const UniUiOTP: ComponentType<Record<string, unknown>>;
export declare const UniUiCardWithOptions: ComponentType<Record<string, unknown>>;
export declare const UniUiCheckBox: ComponentType<Record<string, unknown>>;
export interface UniUiBaseControlProps {
  id?: string;
  name?: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: string | { message?: string };
  required?: boolean;
  className?: string;
}

export interface UniUiSelectOption {
  label?: ReactNode;
  value?: string | number;
  key?: string | number;
  disabled?: boolean;
  [key: string]: unknown;
}

export interface UniUiSelectProps extends UniUiBaseControlProps {
  options?: UniUiSelectOption[];
  value?: unknown;
  defaultValue?: unknown;
  onChange?: (value: unknown, option?: UniUiSelectOption | UniUiSelectOption[]) => void;
  placeholder?: string;
  showSearch?: boolean;
  allowClear?: boolean;
  mode?: "multiple" | "tags";
  size?: "small" | "middle" | "large";
  status?: "error" | "warning";
  disabled?: boolean;
  loading?: boolean;
  filterOption?: boolean | ((input: string, option?: UniUiSelectOption) => boolean);
  selectClassName?: string;
  [key: string]: unknown;
}

export interface UniUiSliderProps extends UniUiBaseControlProps {
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  range?: boolean;
  marks?: Record<number, ReactNode>;
  disabled?: boolean;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  sliderClassName?: string;
  [key: string]: unknown;
}

export interface UniUiTagInputProps extends UniUiBaseControlProps {
  options?: (string | UniUiSelectOption)[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  tokenSeparators?: string[];
  maxCount?: number;
  allowClear?: boolean;
  size?: "small" | "middle" | "large";
  status?: "error" | "warning";
  disabled?: boolean;
  selectClassName?: string;
  tagRender?: (props: {
    label: ReactNode;
    value: unknown;
    closable: boolean;
    onClose: () => void;
  }) => ReactNode;
  [key: string]: unknown;
}

export interface UniUiRatingProps extends UniUiBaseControlProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  count?: number;
  allowHalf?: boolean;
  allowClear?: boolean;
  disabled?: boolean;
  character?: ReactNode;
  tooltips?: string[];
  showValue?: boolean;
  rateClassName?: string;
  [key: string]: unknown;
}

export interface UniUiTextAreaProps extends UniUiBaseControlProps {
  value?: string;
  defaultValue?: string;
  onChange?: (event: unknown) => void;
  placeholder?: string;
  rows?: number;
  autoSize?: boolean | { minRows?: number; maxRows?: number };
  showCount?: boolean;
  maxLength?: number;
  disabled?: boolean;
  readOnly?: boolean;
  size?: "small" | "middle" | "large";
  status?: "error" | "warning";
  textAreaClassName?: string;
  [key: string]: unknown;
}

export interface UniUiColorPickerProps extends UniUiBaseControlProps {
  value?: unknown;
  defaultValue?: unknown;
  onChange?: (color: unknown, css: string) => void;
  onChangeComplete?: (color: unknown) => void;
  format?: "rgb" | "hex" | "hsb";
  showText?: boolean | ((color: unknown) => ReactNode);
  allowClear?: boolean;
  disabled?: boolean;
  disabledAlpha?: boolean;
  presets?: { label: ReactNode; colors: string[]; defaultOpen?: boolean }[];
  size?: "small" | "middle" | "large";
  pickerClassName?: string;
  [key: string]: unknown;
}

export declare const UniUiActionButtons: ComponentType<Record<string, unknown>>;
export declare const UniUiSelect: ComponentType<UniUiSelectProps>;
export declare const UniUiSlider: ComponentType<UniUiSliderProps>;
export declare const UniUiTagInput: ComponentType<UniUiTagInputProps>;
export declare const UniUiRating: ComponentType<UniUiRatingProps>;
export declare const UniUiTextArea: ComponentType<UniUiTextAreaProps>;
export interface UniUiIpAddressProps extends UniUiBaseControlProps {
  version?: "v4" | "v6" | "both";
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: "small" | "middle" | "large";
  status?: "error" | "warning";
  disabled?: boolean;
  readOnly?: boolean;
  inputClassName?: string;
  [key: string]: unknown;
}

export interface UniUiCardInputProps extends UniUiBaseControlProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: "small" | "middle" | "large";
  status?: "error" | "warning";
  disabled?: boolean;
  readOnly?: boolean;
  inputClassName?: string;
  [key: string]: unknown;
}

export declare const UniUiColorPicker: ComponentType<UniUiColorPickerProps>;
export declare const UniUiIpAddress: ComponentType<UniUiIpAddressProps>;
export declare const UniUiCardInput: ComponentType<UniUiCardInputProps>;
export declare const JSONViewer: ComponentType<Record<string, unknown>>;

export declare const formConfig: FormConfig;
export declare const DEFAULT_FIELD_TYPES: FieldTypeDefinition[];
