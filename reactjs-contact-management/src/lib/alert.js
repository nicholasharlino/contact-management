import Swal from "sweetalert2";

export function alertError(message) {
  return Swal.fire({
    icon: "error",
    title: "Error",
    text: message,
  });
}

export function alertSuccess(message) {
  return Swal.fire({
    icon: "success",
    title: "Success",
    text: message,
  });
}

export async function alertConfirm(message) {
  const result = Swal.fire({
    icon: "question",
    title: "Are you sure?",
    text: message,
    showCancelButton: true,
    cancelButtonText: "Cancel!",
    cancelButtonColor: "#f10e0e",
    confirmButtonColor: "#2b72f8",
    confirmButtonText: "Oke",
  });
  // return boolean
  return (await result).isConfirmed;
}
