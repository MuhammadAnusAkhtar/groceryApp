const API = "http://localhost:5000/api/auth";

async function signup() {
  try {
    const res = await fetch(API + "/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        password: password.value
      })
    });

    const data = await res.json();
    console.log(data);

    alert("Signup done");
  } catch (err) {
    console.error(err);
    alert("Error in signup");
  }
}
async function login() {
  const res = await fetch(API + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: loginEmail.value,
      password: loginPassword.value
    })
  });

  const data = await res.json();
  localStorage.setItem("token", data.token);

  document.getElementById("home").innerHTML =
    "Welcome " + data.user.name;
}