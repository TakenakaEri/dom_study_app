// getElementByIdを使う
const title1 = document.getElementById("title");
console.log(title1);

// querySelectorを使う
const title2 = document.querySelector("#title");
console.log(title2);

// getElementsByClassNameを使う（クラス名でエレメントを取得）
const containers = document.getElementsByClassName("container");
console.log(containers);

// querySelectorを使う(クラス名の場合は.をつける)
const container = document.querySelector(".container");
console.log(container);

// // querySelectorAll(複数のElementを取得できる)
const containers2 = document.querySelectorAll(".container");
console.log(containers2);
