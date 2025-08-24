//src/components/FormInput

//React
import  { useState } from "react";
import { useFormContext } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const FormInput = ({ name, label, type = "text", placeholder, onClick, options, className="" }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showPassword ? "text" : type;
  const inputBoxTypes = ["text", "email", "password", "number", "date"];

  return (
    <div className="mb-3">
      {type !== "forgot-password" && label && (
        <label className="form-label">{label}</label>
      )}
      <div className="input-group">
        {inputBoxTypes.includes(type) && (
          <input
            type={inputType}
            {...register(name, { required: `${label} is required` })}
            placeholder={placeholder || label}
            className={`form-control ${className}`}
          />
        )}

        {type === "forgot-password" && (
          <div className="w-100 text-end">
            <button
              type="button"
              className="btn btn-link text-decoration-none fw-semibold text-primary"
              onClick={onClick}
            >
              {label}
            </button>
          </div>
        )}

        {
          type === "select" && (
            <select
              {...register(name, { required: `${label} is required` })}
              className="form-select"
            >
              <option value="">Select {label}</option>
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}

        {type === "password" && (
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => setShowPassword((prev) => !prev)}
            title={showPassword ? "Hide password" : "Show password"}
          >
            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            <span className="visually-hidden">
              {showPassword ? "Hide password" : "Show password"}
            </span>
          </button>
        )}
      </div>
      {errors[name] && (
        <p className="text-danger small">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FormInput;
