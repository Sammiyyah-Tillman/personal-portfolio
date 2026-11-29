const themeToggle = document.querySelector('#theme-toggle');
themeToggle.addEventListener('click',() => {
  const isDark = document.body.classList.toggle('dark-mode');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? 'Toggle Light Mode' : 'Toggle Dark Mode';
});

const goalInput = document.querySelector("#goal-input");
const addGoalBtn = document.querySelector("#add-goal-btn");
const goalList = document.querySelector("#goal-list");

if (addGoalBtn) {
  addGoalBtn.addEventListener("click", function () {
    const text = goalInput.value.trim();
    if (text === "") return;

const li = document.createElement("li");
    li.textContent = text + " ";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      li.remove();
    });

li.appendChild(removeBtn);
    goalList.appendChild(li);
    goalInput.value = "";
  });
}

Sammiyyah Tillman
