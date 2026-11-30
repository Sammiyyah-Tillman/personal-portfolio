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
    goalInput.style.borderColor = "";
  });
}
const contactForm = document.querySelector("form");

if(contactForm) {
  const fields = [
    {
      input: document.querySelector("#name"),
      error: document.querySelector("#name-error"),
      message: "Please enter your name."
    },
    {
      input: document.querySelector("#email"),
      error: document.querySelector("#email-error"),
      message: "Please enter your email address."
    },
    {
      input: document.querySelector("#message"),
      error: document.querySelector("#message-error"),
      message: "Please enter a message."
    }
  ];
  fields.forEach(({ input, error }) => {
    if (input && error) {
      input.addEventListener("input", () => {
        if (input.value.trim() !== "") {
          error.textContent = "";
        }
      });
    }
  });
  contactForm.addEventListener("submit", (event) => {
    let hasError = false;

    fields.forEach(({ input, error, message }) => {
      if (input && error) {
        if (input.value.trim() === "") {
          event.preventDefault();
          error.textContent = message;
          hasError = true;
        } else {
          error.textContent = "";
        }
      }
    });
  });
}
