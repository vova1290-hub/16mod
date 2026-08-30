function greeting() {
  const username = prompt("Введите имя пользователя");
  if (username === "") {
    throw new error("имя обязательно")
  }
  return username
}
try { 
  greeting();
} catch(error) { 
  alert(error.message);
}