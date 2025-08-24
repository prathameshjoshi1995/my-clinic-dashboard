//src/services/Api
import axios from "axios";

//#region URLs

const baseUrl = "https://testapi1.clients.amunistech.in/doctorhub/api/Doctor/";

// Note: API functions now accept an optional 'navigate' parameter for React Router navigation
// instead of using window.location.href for consistency across the app

//Doctor User

const signUpUser_URL = baseUrl + "DoctorUsers/SignUpUser";
const verifyUser_URL = baseUrl + "DoctorUsers/VerifyUser";
const generateOtp_URL = baseUrl + "DoctorUsers/GenerateOtp";
const verifyOtp_URL = baseUrl + "DoctorUsers/VerifyOtp";
const updateUserPassword_URL = baseUrl + "DoctorUsers/UpdateUserPassword";
const getUserDetails_URL = baseUrl + "DoctorUsers/GetUserDetails";

//#endregion

//#region Patient API

const getPatients_URL = baseUrl + "Patients/GetPatients";
const createPatient_URL = baseUrl + "Patients/CreatePatient";
const updatePatient_URL = baseUrl + "Patients/UpdatePatient";
const deletePatient_URL = baseUrl + "Patients/DeletePatient";

//#endregion

//#region Utilities
export function getAxios() {
  return axios.create({
    baseURL: baseUrl,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("dh_token")}`,
    },
  });
}

export function checkSession(response) {
  if (response.status === 200 && !response.data.isValidSession)
    window.location.href = "/login";

  return response;
}

//#endregion

//#region Doctor Users

//#region Register User
export async function signUpUser(
  clinicName,
  doctorName,
  email,
  phone,
  password
) {
  let url = signUpUser_URL;

  let inputData = {
    clinicName: clinicName,
    doctorName: doctorName,
    emailId: email,
    mobile: phone,
    password: password,
  };

  return checkSession(await getAxios().post(url, inputData));
}
//#endregion

//#region Verify User
export async function verifyUser(username, password) {
  let url = verifyUser_URL;

  let inputData = {
    username: username,
    password: password,
  };

  return checkSession(await getAxios().post(url, inputData));
}
//#endregion

//#region Generate OTP
export async function generateOtp(username) {
  let url = generateOtp_URL;
  let inputData = {
    username: username,
  };

  return checkSession(await getAxios().post(url, inputData));
}

//#endregionfunctions in api.jsx

//#region Verify OTP
export async function verifyOtp(username, otp) {
  let url = verifyOtp_URL;
  let inputData = {
    username: username,
    otp: otp,
  };

  return checkSession(await getAxios().post(url, inputData));
}
//#endregion

//#region Update User Password
export async function updateUserPassword(newPassword) {
  let url = updateUserPassword_URL;
  let inputData = {
    password: newPassword,
  };

  return checkSession(await getAxios().post(url, inputData));
}
//#endregion

//#region Get User Details
export async function getUserDetails(data) {
  let url = getUserDetails_URL;
  return checkSession(await getAxios().post(url, data));
}
//#endregion

//#endregion

//#region Patients 

//#region Get Patients
export async function getPatients(pageNo, idCap, limitCount, searchParameters) {
  let url = getPatients_URL;
  let inputData = {
    pageNo: pageNo,
    idCap: idCap,
    limitCount: limitCount,
    searchParameters: searchParameters
  };

  return checkSession(await getAxios().post(url, inputData));
}

//#endregion

//#region Create Patient
export async function createPatient(
  name,
  email,
  phone,
  gender,
  dob,
  height,
  weight,
  bloodGroup,
  occupation,
  allergies,
  city

) {
  let url = createPatient_URL;

  let inputData = {
    name: name,
    emailId: email,
    mobile: phone,
    gender: gender,
    dob: dob,
    height: height,
    weight: weight,
    bloodGroup: bloodGroup,
    occupation: occupation,
    allergies: allergies,
    city: city
  };

  return checkSession(await getAxios().post(url, inputData));
}
//#endregion

//#region Update Patient
export async function updatePatient(
  id,
  name,
  email,
  phone,
  gender,
  dob,
  height,
  weight,
  bloodGroup,
  occupation,
  allergies,
  city
) {
  let url = updatePatient_URL;

  let inputData = {
    id: id,
    name: name,
    emailId: email,
    mobile: phone,
    gender: gender,
    dob: dob,
    height: height,
    weight: weight,
    bloodGroup: bloodGroup,
    occupation: occupation,
    allergies: allergies,
    city: city
  };

  return checkSession(await getAxios().post(url, inputData));
}

//#endregion

//#region Delete Patient
export async function deletePatient(id) {
  let url = deletePatient_URL;
  let inputData = {
    id: id
  };

  return checkSession(await getAxios().post(url, inputData));
}

//#endregion

//#endregion