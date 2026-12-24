import React, { useMemo } from "react";
import { Controller, useForm, FormProvider } from "react-hook-form";
import UniUiButton from "components/button";
import UniUiActionButtons from "components/action-buttons";
import UniUiInput from "components/input";
import UniUiLabel from "components/label";
import { useRHFSectionActions } from "hooks/useRHFSectionActions";
import UniUiPreviewValues from "components/preview-values";
import { fieldMapper } from "components/form-fields/field-mapper";
import {
  normalizeArrayValue,
  normalizeValidationRules,
} from "components/form-fields/form-helpers";
import { getFieldType, resolveFieldTypes } from "components/form-builder/field-types";
import Typography from "components/typography/typography";
import UniUiUpload from "components/file-upload";
import "./form-fields.css";

const BUILTIN_WRAPPER_TYPES = new Set([
  "search",
  "currency",
  "url",
  "slug",
  "ipAddress",
  "cardInput",
  "select",
  "multiSelect",
  "tagInput",
  "checkboxGroup",
  "radioCards",
  "slider",
  "rating",
  "colorPicker",
  "dateTimePicker",
  "dateRange",
  "reference",
  "array",
  "otP",
  "otp",
]);

const ARRAY_VALUE_TYPES = new Set([
  "array",
  "tagInput",
  "multiSelect",
  "checkboxGroup",
]);

const FormFields = ({
  formConfig,
  onSubmit: onSubmitProp,
  fieldTypes,
  customFieldTypes,
}) => {
  const formMethods = useForm({ mode: "onChange", criteriaMode: "all" });
  const {
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields },
    watch,
    control,
    reset,
    setValue,
    getValues,
  } = formMethods;

  const resolvedFieldTypes = useMemo(
    () => resolveFieldTypes(fieldTypes, customFieldTypes),
    [fieldTypes, customFieldTypes]
  );

  const { handleAction } = useRHFSectionActions({
    reset,
    setValue,
    getValues,
  });

  const onSubmit = async (data) => {
    if (onSubmitProp) {
      onSubmitProp(data);
    } else {
      console.log(data);
    }
  };

  const getError = (errs, name) => {
    if (!name) return undefined;
    return name.split(".").reduce((acc, part) => acc?.[part], errs);
  };

  // Watch all form values
  const allValues = watch();

  const submitButtonConfig = formConfig?.submitButton || {};
  const submitLabel = submitButtonConfig.children || "Submit";

  return (
    <div>
      <FormProvider {...formMethods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {formConfig.sections.map(
            ({ key, title, actions, visible, className, fieldGroups }) => {
              return (
                visible && (
                  <div key={key} className={`${className || "card"}`}>
                    <h2>{title}</h2>
                    {actions && actions.length > 0 && (
                      <div className="field-group-col__actions">
                        <UniUiActionButtons
                          actions={actions}
                          onAction={handleAction}
                        />
                      </div>
                    )}
                    {fieldGroups.map(
                      ({ key: groupKey, actions: groupActions, fields }, idx) => {
                        return (
                          <div
                            key={`${groupKey + idx}`}
                            className="field-group-row"
                          >
                            {groupActions && groupActions.length > 0 && (
                              <div className="field-group-col__actions">
                                <UniUiActionButtons
                                  actions={groupActions}
                                  onAction={handleAction}
                                />
                              </div>
                            )}
                            {fields.map((rawField, fieldIdx) => {
                              const {
                                name,
                                label,
                                type,
                                description,
                                className: fieldClassName,
                                inputClassName,
                                validation,
                                size,
                                placeholder,
                                options,
                                dragger,
                                handleCustomRequest,
                                defaultValue,
                                to,
                                of,
                                min,
                                max,
                                step,
                                range,
                                count,
                                allowHalf,
                                format,
                                version,
                                currency,
                                length,
                                mask,
                                readOnly,
                                disabled,
                                ...field
                              } = rawField;

                              const colClassName = [
                                "field-group-col",
                                fieldClassName,
                              ]
                                .filter(Boolean)
                                .join(" ");

                              const typeDef = getFieldType(
                                type,
                                resolvedFieldTypes
                              );
                              const hasCustomRenderer =
                                typeof typeDef?.renderField === "function";
                              const isFileUploadType =
                                type === "fileUpload" || type === "image";
                              const useBuiltInUpload =
                                isFileUploadType && !hasCustomRenderer;
                              const MappedComponent = fieldMapper[type];
                              const isFallback =
                                !hasCustomRenderer &&
                                !isFileUploadType &&
                                !MappedComponent;
                              const FieldComponent =
                                MappedComponent || UniUiInput;
                              const resolvedInputType =
                                isFallback || type === "string" ? "text" : type;
                              const isDisabled = Boolean(readOnly || disabled);
                              const resolvedDefaultValue =
                                ARRAY_VALUE_TYPES.has(type) &&
                                defaultValue !== undefined
                                  ? normalizeArrayValue(defaultValue)
                                  : defaultValue;

                              const normalizedRules =
                                normalizeValidationRules(validation);
                              const errorObj = getError(errors, name);
                              const isTouched = !!getError(touchedFields, name);
                              const isDirty = !!getError(dirtyFields, name);

                              return (
                                <div
                                  key={`${name || "field"}_${fieldIdx}`}
                                  className={colClassName}
                                  data-field-type={type}
                                  data-field-name={name}
                                >
                                  {label && (
                                    <UniUiLabel
                                      name={name}
                                      label={label}
                                      control={control}
                                    />
                                  )}

                                  {useBuiltInUpload ? (
                                    <UniUiUpload
                                      key={name}
                                      name={name}
                                      control={control}
                                      fileUpload={handleCustomRequest}
                                      className={inputClassName}
                                    />
                                  ) : (
                                    <Controller
                                      name={name}
                                      control={control}
                                      rules={normalizedRules}
                                      defaultValue={resolvedDefaultValue}
                                      render={({
                                        field: controllerField,
                                        fieldState,
                                      }) => {
                                        if (hasCustomRenderer) {
                                          return typeDef.renderField({
                                            field: rawField,
                                            control,
                                            value: controllerField.value,
                                            onChange: controllerField.onChange,
                                            error: fieldState.error,
                                            disabled: isDisabled,
                                          });
                                        }

                                        if (BUILTIN_WRAPPER_TYPES.has(type)) {
                                          return (
                                            <FieldComponent
                                              name={name}
                                              value={controllerField.value}
                                              onChange={controllerField.onChange}
                                              placeholder={placeholder}
                                              size={size || "small"}
                                              options={options}
                                              mode={
                                                type === "multiSelect"
                                                  ? "multiple"
                                                  : undefined
                                              }
                                              to={to}
                                              of={of}
                                              min={min}
                                              max={max}
                                              step={step}
                                              range={range}
                                              count={count}
                                              allowHalf={allowHalf}
                                              format={format}
                                              version={version}
                                              currency={currency}
                                              length={length}
                                              mask={mask}
                                              error={fieldState.error}
                                              disabled={isDisabled}
                                              readOnly={Boolean(readOnly)}
                                              className={inputClassName}
                                            />
                                          );
                                        }

                                        return (
                                          <FieldComponent
                                            {...controllerField}
                                            type={resolvedInputType}
                                            label={label}
                                            error={fieldState.error}
                                            placeholder={
                                              isFallback
                                                ? placeholder ||
                                                  `Enter ${label || name || type}`
                                                : placeholder
                                            }
                                            size={size || "small"}
                                            options={options}
                                            value={controllerField.value}
                                            checked={controllerField.value}
                                            dragger={dragger}
                                            disabled={
                                              disabled !== undefined
                                                ? Boolean(disabled)
                                                : undefined
                                            }
                                            readOnly={
                                              readOnly !== undefined
                                                ? Boolean(readOnly)
                                                : undefined
                                            }
                                            className={inputClassName}
                                            {...field}
                                          />
                                        );
                                      }}
                                    />
                                  )}

                                  {description && (
                                    <p className="field-group-col__description">
                                      {description}
                                    </p>
                                  )}

                                  {errorObj && !useBuiltInUpload && (
                                    <>
                                      {errorObj.types
                                        ? Object.values(errorObj.types).map(
                                            (msg, errIdx) => (
                                              <Typography
                                                variant="caption"
                                                error
                                                gutterBottom
                                                key={`${errIdx}-${msg}`}
                                              >
                                                {msg}
                                              </Typography>
                                            )
                                          )
                                        : errorObj.message && (
                                            <Typography
                                              variant="caption"
                                              error
                                              gutterBottom
                                              key="single-message"
                                            >
                                              {errorObj.message}
                                            </Typography>
                                          )}
                                    </>
                                  )}
                                  {isTouched && !useBuiltInUpload && (
                                    <div className="field-group-col__state--touched">
                                      Touched
                                    </div>
                                  )}
                                  {isDirty && !useBuiltInUpload && (
                                    <div className="field-group-col__state--dirty">
                                      Dirty (Value changed)
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        );
                      }
                    )}
                  </div>
                )
              );
            }
          )}
          <UniUiButton
            type="submit"
            className={submitButtonConfig.className}
            style={submitButtonConfig.style}
          >
            {submitLabel}
          </UniUiButton>
        </form>
      </FormProvider>
      {/* Preview Mode */}
      {formConfig?.previewValues?.visible && (
        <UniUiPreviewValues
          values={allValues}
          touchedFields={touchedFields}
          dirtyFields={dirtyFields}
        />
      )}
    </div>
  );
};

export default FormFields;
