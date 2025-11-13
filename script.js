// 🌟 Password Strength Checker + Redirect Function

function checkStrength(password) {
  const strength = document.getElementById("strength");
  let strengthValue = "";

  if (password.length < 6) {
    strengthValue = "Weak 🔴";
    strength.style.color = "red";
  } else if (password.length < 10) {
    strengthValue = "Medium 🟠";
    strength.style.color = "orange";
  } else {
    strengthValue = "Strong 🟢";
    strength.style.color = "green";
  }

  strength.textContent = strengthValue;
}

function registerSuccess(redirectPage) {
  alert("Registration Successful!");
  window.location.href = redirectPage;
}
