import React from "react";
import { Controller, useForm, FormProvider } from "react-hook-form";
import UniUiButton from "components/button";
import UniUiActionButtons from "components/action-buttons";
import UniUiLabel from "components/label";
import { useRHFSectionActions } from "hooks/useRHFSectionActions";
import UniUiPreviewValues from "components/preview-values";
import { fieldMapper } from "components/form-fields/field-mapper";
import Typography from "components/typography/typography";
import UniUiUpload from "components/file-upload";
import "./form-fields.css";

const FormFields = ({ formConfig, onSubmit: onSubmitProp }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields },
    watch,
    control,
    reset,
    setValue,
    getValues,
  } = useForm({ mode: "onChange", criteriaMode: "all" });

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
    return name.split(".").reduce((acc, part) => acc?.[part], errs);
  };

  // Watch all form values
  const allValues = watch();

  const submitButtonConfig = formConfig?.submitButton || {};
  const submitLabel = submitButtonConfig.children || "Submit";

  return (
    <div>
      <FormProvider>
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
                    {fieldGroups.map(({ key: groupKey, actions: groupActions, fields }, idx) => {
                      return (
                        <div key={`${groupKey + idx}`} className="field-group-row">
                          {groupActions && groupActions.length > 0 && (
                            <div className="field-group-col__actions">
                              <UniUiActionButtons
                                actions={groupActions}
                                onAction={handleAction}
                              />
                            </div>
                          )}
                          {fields.map(
                            ({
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
                              ...field
                            }) => {
                              const colClassName = ["field-group-col", fieldClassName]
                                .filter(Boolean)
                                .join(" ");

                              return (
                                <div
                                  key={name}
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
                                  {fieldMapper[type] &&
                                    (() => {
                                      const FieldComponent = fieldMapper[type];
                                      const errorObj = getError(errors, name);
                                      const isTouched = !!getError(
                                        touchedFields,
                                        name
                                      );
                                      const isDirty = !!getError(
                                        dirtyFields,
                                        name
                                      );

                                      if (type === "fileUpload") {
                                        return (
                                          <>
                                            <UniUiUpload
                                              key={name}
                                              name={name}
                                              control={control}
                                              fileUpload={handleCustomRequest}
                                              className={inputClassName}
                                            />
                                            {description && (
                                              <p className="field-group-col__description">
                                                {description}
                                              </p>
                                            )}
                                          </>
                                        );
                                      }

                                      return (
                                        <>
                                          <Controller
                                            name={name}
                                            control={control}
                                            rules={validation}
                                            render={({
                                              field: controllerField,
                                              fieldState,
                                            }) => (
                                              <FieldComponent
                                                {...register(
                                                  field.name,
                                                  field.validation
                                                )}
                                                {...controllerField}
                                                type={type}
                                                label={label}
                                                error={fieldState.error}
                                                placeholder={placeholder}
                                                size={size || "small"}
                                                options={options} // for dropdown/radio
                                                value={controllerField.value}
                                                checked={controllerField.value} // for checkbox/radio
                                                dragger={dragger} // for file upload
                                                className={inputClassName}
                                                {...field} // spread other props
                                              />
                                            )}
                                          />

                                          {description && (
                                            <p className="field-group-col__description">
                                              {description}
                                            </p>
                                          )}

                                          {errorObj && (
                                            <>
                                              {errorObj.types
                                                ? Object.values(
                                                    errorObj.types
                                                  ).map((msg, errIdx) => (
                                                    <Typography
                                                      variant="caption"
                                                      error
                                                      gutterBottom
                                                      key={`${errIdx}-${msg}`}
                                                    >
                                                      {msg}
                                                    </Typography>
                                                  ))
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
                                          {isTouched && (
                                            <div className="field-group-col__state--touched">
                                              Touched
                                            </div>
                                          )}
                                          {isDirty && (
                                            <div className="field-group-col__state--dirty">
                                              Dirty (Value changed)
                                            </div>
                                          )}
                                        </>
                                      );
                                    })()}
                                  {!fieldMapper[type] && description && (
                                    <p className="field-group-col__description">
                                      {description}
                                    </p>
                                  )}
                                </div>
                              );
                            }
                          )}
                        </div>
                      );
                    })}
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
