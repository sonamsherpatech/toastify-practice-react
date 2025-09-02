import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export default function ToastifyEx() {
  const showToast = () => {
    Toastify({
      text: "Hello React!",
      duration: 5000,
      gravity: "top",
      position: "right",
      style: { background: "purple" },
      close: true,
    }).showToast();
  };
  return (
    <div>
      <button onClick={showToast}>Show Toast</button>
    </div>
  );
}
