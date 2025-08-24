//src/components/FormWrapper
import { useForm, FormProvider } from "react-hook-form";

const FormWrapper = ({
  onSubmit,
  children,
  defaultValues = {},
  className = "",
}) => {
  const methods = useForm({ defaultValues });

  return (
    <FormProvider {...methods} className="" >
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className={`space-y-3 ${className}`}
      >
        {children}
      </form>
    </FormProvider>
  );
};

export default FormWrapper;
