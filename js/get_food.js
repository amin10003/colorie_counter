import CalorieData from "/fixing_folder/js/api.js";

function getStoredFood() {
  const saved_food = localStorage.getItem("food_list");
  if (!saved_food) return [];
  const convert_food_list = JSON.parse(saved_food);
  console.log(convert_food_list);

  convert_food_list.forEach((item) => CalorieData(item));
  return convert_food_list;
}

export default getStoredFood;
