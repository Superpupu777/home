const people = [];

for (let i = 0; i < 10; i++) {
    var name = prompt("Введите имя");
    var age = +prompt("Введите возраст " + name);
    console.log("Пользователь " + i);
    console.log("Имя " + name);
    console.log("Возраст " + age);
    people.push({ name, age });
}

console.log(people);