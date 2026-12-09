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

const url = "https://api.open-meteo.com/v1/forecast?latitude=36.17&longitude=-115.14&current=temperature_2m&temperature_unit=fahrenheit";
const tempText = document.querySelector("#temp");
const statusText = document.querySelector("#status");

if (tempText) {
  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Error " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      tempText.textContent = data.current.temperature_2m + " °F";
      if (statusText) statusText.textContent = "";
    })
    .catch(function (error) {
      tempText.textContent = "--";
      if (statusText) {
        statusText.textContent = "Sorry, the weather isn't available (" + error.message + ")";
      }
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
const form = document.querySelector("#contact-form");
const requiredFields = document.querySelectorAll("#contact-form [required]");
const email = document.querySelector("#email");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let hasError = false;

    if (formStatus) {
      formStatus.textContent = "";
    }

    const customMessages = {
      name: "Please enter your name.",
      email: "Please enter your email address.",
      subject: "Please enter a subject.",
      message: "Please enter a message."
    };

    requiredFields.forEach(function (field) {
      const error = document.querySelector("#" + field.id + "-error");
      if (field.value.trim() === "") {
        if (error) {
          error.textContent = customMessages[field.id] || "Please fill in this field.";
        }
        field.setAttribute("aria-invalid", "true");
        hasError = true;
      }
    });

    if (email && email.value.trim() !== "" && !emailPattern.test(email.value.trim())) {
      const emailError = document.querySelector("#email-error");
      if (emailError) {
        emailError.textContent = "Please enter a valid email address with @ and a domain (e.g., name@example.com).";
      }
      email.setAttribute("aria-invalid", "true");
      hasError = true;
    }

    if (!hasError) {
      if (formStatus) {
        formStatus.textContent = "Thanks for reaching out! Your message has been sent.";
      }
      form.reset();
    }
  });
}
const form = document.querySelector("#contact-form");
const requiredFields = document.querySelectorAll("#contact-form [required]");
const email = document.querySelector("#email");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const customMessages = {
  name: "Please enter your name.",
  email: "Please enter your email address.",
  subject: "Please enter a subject.",
  message: "Please enter a message."
};

function validateField(field) {
  const error = document.querySelector("#" + field.id + "-error");
  const value = field.value.trim();

  if (value === "") {
    if (error) {
      error.textContent = customMessages[field.id] || "Please fill in this field.";
    }
    field.setAttribute("aria-invalid", "true");
    return false;
  }

  if (field.id === "email" && !emailPattern.test(value)) {
    if (error) {
      error.textContent = "Please enter a valid email address with @ and a domain (e.g., name@example.com).";
    }
    field.setAttribute("aria-invalid", "true");
    return false;
  }

  if (error) {
    error.textContent = "";
  }
  field.removeAttribute("aria-invalid");
  return true;
}

requiredFields.forEach(function (field) {
  field.addEventListener("input", function () {
    validateField(field);
  });
});

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let hasError = false;

    if (formStatus) {
      formStatus.textContent = "";
    }

    requiredFields.forEach(function (field) {
      const isValid = validateField(field);
      if (!isValid) {
        hasError = true;
      }
    });

    if (!hasError) {
      if (formStatus) {
        formStatus.textContent = "Thanks for reaching out! Your message has been sent.";
      }
      form.reset();
    }
  });
}
