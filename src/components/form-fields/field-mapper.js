import UniUiInput from "components/input";
import UniUiFileUpload from "components/file-upload";
import UniUiSwitch from "components/switch";
import UniUiRadio from "components/radio";
import UniUiDropdown from "components/dropdown";
import UniUiDatePicker from "components/date-picker";
import UniUiTimePicker from "components/time-picker";
import UniUiPhoneInput from "components/phone-input";
import UniUiOTP from "components/otp";
import UniUiCardWithOptions from "components/card-with-options";
import UniUiCheckBox from "components/checkbox";
import UniUiButton from "components/button";
import UniUiLabel from "components/label";
import UniUiActionButtons from "components/action-buttons";
import UrlField from "components/form-fields/fields/url-field";
import SearchField from "components/form-fields/fields/search-field";
import CurrencyField from "components/form-fields/fields/currency-field";
import SlugField from "components/form-fields/fields/slug-field";
import IpAddressField from "components/form-fields/fields/ip-address-field";
import CardInputField from "components/form-fields/fields/card-input-field";
import SelectField from "components/form-fields/fields/select-field";
import TagField from "components/form-fields/fields/tag-field";
import CheckboxGroupField from "components/form-fields/fields/checkbox-group-field";
import RadioCardsField from "components/form-fields/fields/radio-cards-field";
import SliderField from "components/form-fields/fields/slider-field";
import RatingField from "components/form-fields/fields/rating-field";
import ColorPickerField from "components/form-fields/fields/color-picker-field";
import DateTimePickerField from "components/form-fields/fields/date-time-picker-field";
import DateRangeField from "components/form-fields/fields/date-range-field";
import ReferenceField from "components/form-fields/fields/reference-field";
import ArrayField from "components/form-fields/fields/array-field";

export const fieldMapper = {
  label: UniUiLabel,
  button: UniUiButton,
  text: UniUiInput,
  search: SearchField,
  textArea: UniUiInput,
  email: UniUiInput,
  password: UniUiInput,
  number: UniUiInput,
  currency: CurrencyField,
  url: UrlField,
  slug: SlugField,
  ipAddress: IpAddressField,
  cardInput: CardInputField,
  select: SelectField,
  multiSelect: SelectField,
  tagInput: TagField,
  checkboxGroup: CheckboxGroupField,
  radioCards: RadioCardsField,
  slider: SliderField,
  rating: RatingField,
  colorPicker: ColorPickerField,
  dateTimePicker: DateTimePickerField,
  dateRange: DateRangeField,
  reference: ReferenceField,
  array: ArrayField,
  switch: UniUiSwitch,
  checkbox: UniUiCheckBox,
  radio: UniUiRadio,
  dropdown: UniUiDropdown,
  datePicker: UniUiDatePicker,
  timePicker: UniUiTimePicker,
  phoneInput: UniUiPhoneInput,
  otP: UniUiOTP,
  otp: UniUiOTP,
  cardWithOptions: UniUiCardWithOptions,
  fileUpload: UniUiFileUpload,
  actions: UniUiActionButtons,
  // Schema-type aliases
  string: UniUiInput,
  boolean: UniUiCheckBox,
  date: UniUiDatePicker,
  image: UniUiFileUpload,
};
