const buttons = document.querySelectorAll('.calc-btn');
const forms = {
  bmi: document.getElementById('bmiForm'),
  bodyFat: document.getElementById('bodyFatForm'),
  calorieDeficit: document.getElementById('calorieDeficitForm'),
  calorieSurplus: document.getElementById('calorieSurplusForm')
};

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active from all buttons and forms
    buttons.forEach(btn => btn.classList.remove('active'));
    Object.values(forms).forEach(form => form.classList.remove('active'));

    // Add active to clicked button and corresponding form
    button.classList.add('active');
    const target = button.getAttribute('data-target');
    forms[target].classList.add('active');

    // Clear results when switching
    Object.values(forms).forEach(form => {
      const resultDiv = form.querySelector('.result');
      if (resultDiv) resultDiv.innerHTML = '';
      form.reset();
    });
  });
});

// BMI Calculator
const bmiForm = document.getElementById('bmiForm');
const bmiResult = document.getElementById('bmiResult');
bmiForm.addEventListener('submit', e => {
  e.preventDefault();
  const weight = parseFloat(document.getElementById('weight').value);
  const heightCm = parseFloat(document.getElementById('height').value);
  if (weight <= 0 || heightCm <= 0) {
    bmiResult.innerHTML = '<span style="color:red;">Please enter positive numbers only.</span>';
    return;
  }
  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const bmiRounded = bmi.toFixed(2);

  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 24.9) category = 'Normal weight';
  else if (bmi < 29.9) category = 'Overweight';
  else category = 'Obesity';

  bmiResult.innerHTML = `Your BMI is <strong>${bmiRounded}</strong>.<br/><span class="bmi-category">Category: ${category}</span>`;
});

// Body Fat % Calculator (U.S. Navy Method)
const bfForm = document.getElementById('bodyFatForm');
const bodyFatResult = document.getElementById('bodyFatResult');
bfForm.addEventListener('submit', e => {
  e.preventDefault();
  const weight = parseFloat(document.getElementById('bfWeight').value);
  const waist = parseFloat(document.getElementById('bfWaist').value);
  const neck = parseFloat(document.getElementById('bfNeck').value);
  const height = parseFloat(document.getElementById('bfHeight').value);
  if (weight <= 0 || waist <= 0 || neck <= 0 || height <= 0) {
    bodyFatResult.innerHTML = '<span style="color:red;">Please enter positive numbers only.</span>';
    return;
  }

  // Using formula for men (simplified for example):
  // Body Fat % = 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450
  // NOTE: This formula is primarily for men; a female formula would differ, but simplified here for brevity.
  const log10 = x => Math.log10(x);
  const bfPercent = 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450;
  const bfRounded = bfPercent.toFixed(2);

  bodyFatResult.innerHTML = `Estimated Body Fat Percentage: <strong>${bfRounded}%</strong>`;
});

// Calories Deficit Calculator
const cdForm = document.getElementById('calorieDeficitForm');
const calorieDeficitResult = document.getElementById('calorieDeficitResult');
cdForm.addEventListener('submit', e => {
  e.preventDefault();
  const weight = parseFloat(document.getElementById('cdWeight').value);
  const height = parseFloat(document.getElementById('cdHeight').value);
  const age = parseInt(document.getElementById('cdAge').value);
  const gender = document.getElementById('cdGender').value;
  const activityLevel = parseFloat(document.getElementById('cdActivity').value);
  const deficit = parseFloat(document.getElementById('cdDeficit').value);

  if (weight <= 0 || height <= 0 || age <= 0 || deficit < 0 || !gender || !activityLevel) {
    calorieDeficitResult.innerHTML = '<span style="color:red;">Please enter valid inputs.</span>';
    return;
  }

  // BMR calculation (Mifflin-St Jeor Equation)
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const maintenanceCalories = bmr * activityLevel;
  const targetCalories = maintenanceCalories - deficit;

  calorieDeficitResult.innerHTML = `
    Maintenance Calories: <strong>${maintenanceCalories.toFixed(0)} kcal</strong><br/>
    Calories Needed for Deficit: <strong>${targetCalories.toFixed(0)} kcal</strong>
  `;
});

// Calories Surplus Calculator
const csForm = document.getElementById('calorieSurplusForm');
const calorieSurplusResult = document.getElementById('calorieSurplusResult');
csForm.addEventListener('submit', e => {
  e.preventDefault();
  const weight = parseFloat(document.getElementById('csWeight').value);
  const height = parseFloat(document.getElementById('csHeight').value);
  const age = parseInt(document.getElementById('csAge').value);
  const gender = document.getElementById('csGender').value;
  const activityLevel = parseFloat(document.getElementById('csActivity').value);
  const surplus = parseFloat(document.getElementById('csSurplus').value);

  if (weight <= 0 || height <= 0 || age <= 0 || surplus < 0 || !gender || !activityLevel) {
    calorieSurplusResult.innerHTML = '<span style="color:red;">Please enter valid inputs.</span>';
    return;
  }

  // BMR calculation (Mifflin-St Jeor Equation)
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const maintenanceCalories = bmr * activityLevel;
  const targetCalories = maintenanceCalories + surplus;

  calorieSurplusResult.innerHTML = `
    Maintenance Calories: <strong>${maintenanceCalories.toFixed(0)} kcal</strong><br/>
    Calories Needed for Surplus: <strong>${targetCalories.toFixed(0)} kcal</strong>
  `;
});