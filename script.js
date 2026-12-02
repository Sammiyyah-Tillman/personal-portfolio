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

const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const email = document.querySelector("#email");
const message = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formStatus = document.querySelector("#form-status");

const emailPattern = /^\S+@\S+\.\S+$/;

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";
    let isValid = true;

    if (nameInput.value.trim() === "") {
      nameError.textContent = "Please enter your name.";
      isValid = false;
    } else {
      nameError.textContent = "";
    }
    
    const value = email.value.trim();
    if (value === "") {
      emailError.textContent = "Please enter your email.";
      isValid = false;
    } else if (!emailPattern.test(value)) {
      emailError.textContent = "That doesn't look like an email.";
      isValid = false;
    } else {
      emailError.textContent = "";
    }

    if (message.value.trim() === "") {
      messageError.textContent = "Please enter a message.";
      isValid = false;
    } else {
      messageError.textContent = "";
    }

    if (isValid) {
      formStatus.textContent = "Thanks for reaching out! Your message has been sent.";
      form.reset();
    }
  });

  nameInput.addEventListener("input", function () {
    nameError.textContent = "";
  });

  email.addEventListener("input", function () {
    emailError.textContent = "";
  });

  message.addEventListener("input", function () {
    messageError.textContent = "";
  });
}

const url = "https://api.open-meteo.com/v1/forecast?latitude=36.17&longitude=-115.14&current=temperature_2m&temperature_unit=fahrenheit";
const tempText = document.querySelector("#temp");

if (tempText) {
  fetch(url)
    .then(function (response) {
      return response.json(); 
    })
    .then(function (data) {
      console.log(data); 
      tempText.textContent = data.current.temperature_2m + " °F";
    });
}

const webDevFacts = [
  "The very first website ever created went live in August 1991 and is still online today.",
  "JavaScript was created in just 10 days by Brendan Eich in May 1995.",
  "CSS was first proposed in 1994 to separate a webpage's content from its visual design.",
  "There are over 1.1 billion websites on the internet, though fewer than 20% are actively maintained.",
  "The 404 error code means 'Not Found'—a server couldn't locate the requested webpage.",
  "HTML stands for HyperText Markup Language, and it provides the skeleton for every webpage.",
  "The first banner ad on the web appeared in 1994 and had a massive 44% click-through rate.",
  "Responsive web design became essential after mobile web traffic surpassed desktop traffic worldwide."
];

const quoteDisplay = document.querySelector("#quote-display");
const newQuoteBtn = document.querySelector("#new-quote-btn");

if (newQuoteBtn && quoteDisplay) {
  newQuoteBtn.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * webDevFacts.length);
    quoteDisplay.textContent = webDevFacts[randomIndex];
  });
}

const slideElements = document.querySelectorAll(".slide-in-left");

if (slideElements.length > 0) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  slideElements.forEach(function (el) {
    observer.observe(el);
  });
}
