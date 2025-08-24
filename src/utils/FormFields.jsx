//src/utils/FormFields

//#region Register Fields
export const RegisterFields = [
  {
    name: "clinicName",
    label: "Clinic Name",
    type: "text",
    placeholder: "Enter your clinic name",
    validation: { required: "Clinic name is required" },
  },
  {
    name: "doctorName",
    label: "Doctor's Name",
    type: "text",
    placeholder: "Enter doctor's name",
    validation: { required: "Doctor's name is required" },
  },
  {
    isGroup: true,
    fields: [
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter email",
        validation: { required: "Email is required" },
      },
      {
        name: "phone",
        label: "Phone",
        type: "text",
        placeholder: "Enter phone number",
        validation: { required: "Phone number is required" },
      },
    ],
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    validation: { required: "Password is required" },
  },
];

//#endregion

//#region Login Fields
export const LoginFields = [
  {
    name: "username",
    label: "Username (Email/Phone)",
    type: "text",
    placeholder: "Enter your username",
    validation: { required: "Username is required" },
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    validation: { required: "Password is required" },
  },
  {
    name: "forgot-password",
    label: "Forgot Password",
    type: "forgot-password",
    onClick: () => {
      window.location.href = "/forgot-password";
    },
  },
];

//#endregion

//#region Forgot Username Fields
export const ForgotUsernameFields = [
  {
    name: "username",
    label: "Username (Email/Phone)",
    type: "text",
    placeholder: "Enter your username",
    validation: { required: "Username is required" },
  },
];

//#endregion

////#region Otp Fields
export const OtpFields = [
  {
    name: "otp",
    label: "OTP",
    type: "text",
    placeholder: "Enter the OTP",
    validation: { required: "OTP is required" },
  },
];

//#endregion

////#region Reset Password Fields
export const ResetPasswordFields = [
  {
    name: "newPassword",
    label: "New Password",
    type: "password",
    placeholder: "Enter new password",
    validation: { required: "New password is required" },
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm new password",
    validation: { required: "Confirm password is required" },
  },
];

//#endregion

//#region Login Fields
export const PatientAddEditFields = [
  // Name Email
  {
    isGroup: true,
    fields: [
      {
        name: "name",
        label: "Name",
        type: "text",
        placeholder: "Enter patient's name",
        validation: { required: "Patient name is required" },
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter email",
      },
    ],
  },
  //gender DOB
  {
    isGroup: true,
    fields: [
      {
        name: "gender",
        label: "Gender",
        type: "select",
        options: [
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
        ],
        validation: { required: "Gender is required" },
      },
      {
        name: "dob",
        label: "Date of Birth",
        type: "date",
        placeholder: "Enter date of birth",
        validation: { required: "Date of birth is required" },
      },
    ],
  },
  // height weight blood group
  {
    isGroup: true,
    fields: [
      //height weight
      {
        name: "height",
        label: "Height",
        type: "number",
        placeholder: "Enter height",
        className: "col-md-3",
      },
      {
        name: "weight",
        label: "Weight",
        type: "number",
        placeholder: "Enter weight",
        className: "col-md-3",
      },
      //bloodgroup
      {
        name: "bloodGroup",
        label: "Blood Group",
        type: "select",
        options: [
          { value: "A+", label: "A+" },
          { value: "A-", label: "A-" },
          { value: "B+", label: "B+" },
          { value: "B-", label: "B-" },
          { value: "AB+", label: "AB+" },
          { value: "AB-", label: "AB-" },
          { value: "O+", label: "O+" },
          { value: "O-", label: "O-" },
        ],
      },
    ],
  },
  {
    isGroup: true,
    fields: [
      {
        name: "occupation",
        label: "Occupation",
        type: "text",
        placeholder: "Enter occupation",
      },
      {
        name: "allergies",
        label: "Known Allergies",
        type: "text",
        placeholder: "Enter known allergies",
        validation: { required: "Known allergies are required" },
      },
    ],
  },
  {
    isGroup: true,
    fields: [
      {
        name: "phone",
        label: "Phone",
        type: "text",
        placeholder: "Enter Contact Number",
        validation: { required: "Contact Number Required" },
      },
      {
        name: "city",
        label: "City",
        type: "text",
        placeholder: "Enter city",
      },
    ],
  },
];

//#endregion
