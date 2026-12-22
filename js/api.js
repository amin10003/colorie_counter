const display = document.getElementById("display_result");

// console.log(display)

async function CalorieData(food) {
  try {
    const API_ULR = `https://api.api-ninjas.com/v1/nutrition?query=${food}`;
  const response = await fetch(API_ULR, {
    method: "Get",
    headers: {
      "X-Api-Key": "RFU2co6lvB36uZtgt4GOsQofzzr7LSGK6tqrRiOr",
      "Content-type": "application/json",
    },
  });

  const data = await response.json();
  console.log(data);
  for (let item of data) {
    const li = document.createElement("li");
    li.className = `
  w-full
  flex
  items-center
  justify-between
  bg-[#1B1F1A]
  border border-[#2D3F0E]
  rounded-lg
  px-4
  py-3
  mb-3
  shadow-md
  hover:border-[#8CB31D]
  transition-all
  duration-300
`;

    const span = document.createElement("span");
    span.className = `
    w-full flex items-center justify-between
    
    `;
    if (!item.name) return;
    // span.textContent = `${item.name}:${item.fat_total_g}`;
    // span.style.fontWeight = "bold";
    span.innerHTML = `
    <span><b>${item.name}</b>: ${item.fat_total_g}</span>    <span><button class="editBtn">✏️</button>  <button class="delBtn" >🗑️</button></span> 
    `;
    const delBtn = span.querySelector(".delBtn");
    // console.log(delBtn);

    delBtn.addEventListener("click", () => {
      const food_arr = localStorage.getItem("food_list");
      const remove_food = JSON.parse(food_arr) || [];
      const index = remove_food.indexOf(food);

      // console.log(index);
      if (index !== -1) {
        remove_food.splice(index, 1);
        localStorage.setItem("food_list", JSON.stringify(remove_food));

        li.remove();
      }
    });
    const editBtn = span.querySelector(".editBtn");
    editBtn.addEventListener("click", () => {
      // console.log(`This is the  edit button ${editBtn}`)
      const edit_input = document.createElement("input");
      edit_input.className = `
      outline-none
      rounded-md
      px-2
      text-black
      focus:outline-[#8CB31D]
      transition-all
      duration-300`;
      edit_input.type = "text";
      edit_input.value = food;

      const save_Btn = document.createElement("button");
      save_Btn.textContent = "💾";
      save_Btn.addEventListener("click", () => {
        const edited_Food = localStorage.getItem("food_list");
        const convert_edited_food = JSON.parse(edited_Food) || [];
        const index = convert_edited_food.indexOf(food);
        const store_edite_food = edit_input.value.trim().toLowerCase();
        if (!store_edite_food) {
          alert("Please enter a food name!");
          return;
        }
        if (store_edite_food !== food && convert_edited_food.includes()) {
          alert("Food  already existed");
          return;
        }
        if (index !== -1) {
          convert_edited_food[index] = store_edite_food;
          localStorage.setItem(
            "food_list",
            JSON.stringify(convert_edited_food),
          );
          li.remove();
          CalorieData(store_edite_food);
        }
      });

      li.replaceChildren(edit_input, save_Btn);
    });
    li.appendChild(span);
    display.appendChild(li);
    
  }
    
  } catch (e) {
    console.error(`Errror fetching data ${e}`)
    
  }
}

// CalorieData("rice")
export default CalorieData;
