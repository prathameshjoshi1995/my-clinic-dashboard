
// Toastify helper function
import { toast } from "react-toastify";
export const notify = (message, type = "success") => {
  if (type === "success") toast.success(message);
  else if (type === "error") toast.error(message);
  else toast.info(message);
};