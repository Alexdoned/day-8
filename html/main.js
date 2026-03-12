let color1 = "blue";
let color2 = "white";
let color3 = "skyblue";

//Variables
let colors = ["blue", "white", "skyblue", "green", "red", "yellow", "purple"];
document.getElementById('demo').innerHTML = colors.join("green");

//Array
colors.unshift("black");
colors.push("violate");
colors.pop();
document.getElementById('demo').innerHTML = colors;

//Object
let person = {
    firstname: "Daivd",
    lastname: "Alex", 
    fullname: function () {
        return this.firstname + "<br>" + this.lastname;
    },
    age: 45
};

document.write(person.firstname + "<br>");
document.write(person.lastname + "<br>");
document.write(person.age + "<br>");