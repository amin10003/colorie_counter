import getStoredFood from "/fixing_folder/js/get_food.js";
import CalorieData from "/fixing_folder/js/api.js";

console.log("Fixing....");
const form = document.getElementById("food_form");

// console.log(form)
let food_arr = JSON.parse(localStorage.getItem("food_list")) || [];
getStoredFood();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const food_input = document.getElementById("food").value.trim().toLowerCase();
  if (food_arr.includes(food_input)) {
    alert('Food already existed!')
    return
  };
  food_arr.push(food_input);
  localStorage.setItem("food_list", JSON.stringify(food_arr) || []);
  //   getStoredFood();
  CalorieData(food_input)
});
