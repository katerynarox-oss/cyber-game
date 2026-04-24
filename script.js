function login() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;

  //  LEVEL 1 (Google Docs)
  if (user === "student" && pass === "1234") {
    window.location.href =
      "https://docs.google.com/document/d/1-q2YV4hLil-VspF4Z-lM-aT7T4bp3CMCgwUEZenxlig/edit?tab=t.0";
    return;
  }

  //  LEVEL 2 (Google Sheets)
  if (user === "data" && pass === "4321") {
    window.location.href =
      "https://docs.google.com/spreadsheets/d/1_hAInYq2yKUtaImz50hJJNrCrNuNaftAEfFTGhJbFbU/edit?gid=0#gid=0";
    return;
  }

  //  EXPLOIT
  if (user === "hack" && pass === "123") {
    window.location.href = "admin.html";
    return;
  }

  //  ADMIN
  if (user === "admin" && pass === "9999") {
    window.location.href = "admin.html";
    return;
  }

  // ❌
  document.getElementById("msg").innerText = "Access denied ❌";
}
document.addEventListener("keydown", function (e) {
  if (e.key.toLowerCase() === "h") {
    alert("Hint: Check system files or inspect the page...");
  }
});
