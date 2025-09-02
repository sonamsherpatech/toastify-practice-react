import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export default function App() {
  //Basic Toastify Configuration
  /*Toastify({
    text: "Basic Toast Example",
    duration: 3000,
  }).showToast();

  //basic toastify useful options/setttings
  Toastify({
    text: "Custom Toast", //the content to be displayed in screen
    duration: 5000, //time before it disappers
    destination: "https://google.com", //Opens links on click
    newWindow: true, //open in new tab
    close: true, //show close button
    gravity: "top", //top or bottom
    position: "right", //left, center, right
    stopOnFocus: true,//pause on hover
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)", //custom color
    },
    onClick: function () {
      console.log("Toast Clicked!");
    },
  }).showToast();

  //Custom Styling
  Toastify({
    text: "Styled Toast",
    style: {
      background: "blue",
      color: "white",
      borderRadius: "10px",
      fontSize: "10px",
    },
    stopOnFocus: true,
  }).showToast();

  //Example:: Practice
  //sucess-message
  Toastify({
    text: "Form Submitted successfully!",
    duration: 3000,
    gravity: "top",
    position: "right",
    style: {
      background: "green"
    }
  }).showToast()

  //error-message
  Toastify({
    text:"Something went wrong!",
    duration: 5000,
    gravity: "top",
    position: "right",
    style: {
      background: "red"
    }
  }).showToast()
  //info-message
  Toastify({
    text: "New Update Available!!",
    duration: 5000,
    gravity: "top",
    position:"right",
    style : {
      background: "orange",
    }
  }).showToast()

  //advanved-feature
  //Clickable link
  Toastify({
    text:"Visit profile",
    duration: 5000,
    destination: "http://github.com",
    newWindow: true,
    close:true,
  }).showToast()

  //permanent toast untill cloased
  Toastify({
    text:"I stay untill you close me",
    duration: -1, //neagive == permanent
    close: true,
  }).showToast();

  //custom callbacks
  Toastify({
    text: "Click me",
    duration: 5000,
    onClick: () => alert("You clicked the toast!"),
  }).showToast();*/

  return "Hello World";
}
