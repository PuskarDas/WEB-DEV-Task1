const paletteSequence = [
  { name: "Solar Coral", color: "#ef6c4d", soft: "rgba(239, 108, 77, 0.22)" },
  { name: "Ocean Slate", color: "#3f7cac", soft: "rgba(63, 124, 172, 0.22)" },
  { name: "Mint Studio", color: "#2c9c7d", soft: "rgba(44, 156, 125, 0.22)" },
  { name: "Plum Signal", color: "#7b4fc9", soft: "rgba(123, 79, 201, 0.22)" }
];

const root = document.documentElement;
const colorButton = document.getElementById("colorButton");
const colorStatus = document.getElementById("colorStatus");
const buttonLab = document.getElementById("buttonLab");
const timeDisplay = document.getElementById("timeDisplay");
const greetingPreview = document.getElementById("greetingPreview");
const greetButton = document.getElementById("greetButton");
const calculatorForm = document.getElementById("calculatorForm");
const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const resultValue = document.getElementById("resultValue");
const resultDetail = document.getElementById("resultDetail");

let paletteIndex = 0;

function applyPalette(index) {
  const palette = paletteSequence[index];
  root.style.setProperty("--button-color", palette.color);
  buttonLab.style.setProperty("--accent-soft", palette.soft);
  colorStatus.textContent = palette.name;
}

function getGreetingData(date = new Date()) {
  const hour = date.getHours();

  if (hour < 12) {
    return { title: "Good morning", tone: "A fresh start for the day ahead." };
  }

  if (hour < 17) {
    return { title: "Good afternoon", tone: "Hope your day is going smoothly." };
  }

  if (hour < 21) {
    return { title: "Good evening", tone: "A great time to wrap up strong work." };
  }

  return { title: "Good night", tone: "Time to slow down and recharge." };
}

function updateTimePanel() {
  const now = new Date();
  const { title, tone } = getGreetingData(now);

  timeDisplay.textContent = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });
  greetingPreview.textContent = `${title}. ${tone}`;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2
  }).format(value);
}

colorButton.addEventListener("click", () => {
  paletteIndex = (paletteIndex + 1) % paletteSequence.length;
  applyPalette(paletteIndex);
});

greetButton.addEventListener("click", () => {
  const now = new Date();
  const { title, tone } = getGreetingData(now);
  const readableTime = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });

  alert(`${title}!\nIt is currently ${readableTime}.\n${tone}`);
});

calculatorForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstValue = Number.parseFloat(firstNumberInput.value);
  const secondValue = Number.parseFloat(secondNumberInput.value);

  if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
    resultValue.textContent = "Invalid input";
    resultDetail.textContent = "Please enter valid numbers in both fields.";
    return;
  }

  const sum = firstValue + secondValue;

  resultValue.textContent = formatNumber(sum);
  resultDetail.textContent =
    `${formatNumber(firstValue)} + ${formatNumber(secondValue)} = ${formatNumber(sum)}`;
});

applyPalette(paletteIndex);
updateTimePanel();
setInterval(updateTimePanel, 60000);
