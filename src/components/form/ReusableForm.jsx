//src/components/ReusableForm
import FormWrapper from "./FormWrapper";
import FormInput from "./FormInput";

const ReusableForm = ({
  fields,
  onSubmit,
  submitButtonText = "Submit",
  submitButtonClass,
}) => {
  return (
    <FormWrapper onSubmit={onSubmit}>
      {fields.map((field, index) =>
        field.isGroup ? (
          <div key={index} className="row">
            {field.fields.map((subField) => (
              <div
                key={subField.name}
                className={subField.className ? subField.className : "col-md-6"}
              >
                <FormInput {...subField} />
              </div>
            ))}
          </div>
        ) : (
          <FormInput key={field.name} {...field} />
        )
      )}

      {/* Submit Button */}
      <button type="submit" className={submitButtonClass}>
        {submitButtonText}
      </button>
    </FormWrapper>
  );
};

export default ReusableForm;
