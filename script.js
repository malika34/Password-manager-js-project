// Mask password with asterisks
function maskPassword(password) {
  return "*".repeat(password.length);
}

// Copy text to clipboard and show temporary alert
function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      const alertBox = document.getElementById("alert");
      alertBox.style.display = "inline";

      setTimeout(() => {
        alertBox.style.display = "none";
      }, 2000);
    })
    .catch(() => {
      alert("Failed to copy to clipboard");
    });
}

// Delete a password by website name
function deletePassword(website) {
  const savedData = JSON.parse(localStorage.getItem("passwords")) || [];
  const updatedData = savedData.filter((item) => item.website !== website);

  localStorage.setItem("passwords", JSON.stringify(updatedData));
  alert(`Deleted password for "${website}"`);
  renderPasswordTable();
}

// Render password table
function renderPasswordTable() {
  const table = document.querySelector("table");
  const savedData = JSON.parse(localStorage.getItem("passwords")) || [];

  if (savedData.length === 0) {
    table.innerHTML = `<tr><td colspan="4" style="text-align:center;">No Data To Show</td></tr>`;
    return;
  }

  // Table header
  let tableHTML = `
        <tr>
            <th>Website</th>
            <th>Username</th>
            <th>Password</th>
            <th>Delete</th>
        </tr>
    `;

  // Table rows
  savedData.forEach(({ website, username, password }) => {
    tableHTML += `
            <tr>
                <td>
                    ${website} 
                    <img onclick="copyToClipboard('${website}')" src="./copy.svg" alt="Copy" width="10" height="10">
                </td>
                <td>
                    ${username} 
                    <img onclick="copyToClipboard('${username}')" src="./copy.svg" alt="Copy" width="10" height="10">
                </td>
                <td>
                    ${maskPassword(password)} 
                    <img onclick="copyToClipboard('${password}')" src="./copy.svg" alt="Copy" width="10" height="10">
                </td>
                <td>
                    <button class="btnsm" onclick="deletePassword('${website}')">Delete</button>
                </td>
            </tr>
        `;
  });

  table.innerHTML = tableHTML;

  // Clear form fields
  websiteInput.value = "";
  usernameInput.value = "";
  passwordInput.value = "";
}

// Save new password
function savePassword(e) {
  e.preventDefault();

  const newEntry = {
    website: websiteInput.value,
    username: usernameInput.value,
    password: passwordInput.value,
  };

  const savedData = JSON.parse(localStorage.getItem("passwords")) || [];
  savedData.push(newEntry);

  localStorage.setItem("passwords", JSON.stringify(savedData));
  alert("Password Saved");

  renderPasswordTable();
}

// Form elements
const websiteInput = document.getElementById("website");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

// Event listener for save button
document.querySelector(".btn").addEventListener("click", savePassword);

// Initial render
renderPasswordTable();
