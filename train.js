const moment = require("moment");

console.log("TRAIN AREA!");
// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];
//callback

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(30, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log("passed here 1");

// asyn function

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 5000);
//     });
//     // return list[5];
//   }
// }

// then / catch
// console.log("passed here 0");
// maslahatBering(30)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");

// async function run() {
//   let javob = await maslahatBering(25);
//   console.log(javob);
//   javob = await maslahatBering(65);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();

// TASK - A
// function countLetter(letter, word) {
//   let count = 0;
//   for (const c of word) {
//     if (c === letter) {
//       count++;
//     }
//   }
//   return count;
// }
// console.log(countLetter("e", "web developmant"));

// TASK B
// function countNumber(word) {
//   let count = 0;
//   for (const raqam of word) {
//     if (raqam >= "0" && raqam <= "9") {
//       count++;
//     }
//   }
//   return count;
// }
// console.log(countNumber("web13de656vel6pma9nt"));

// TASK C
// function checkContent(text1, text2) {
//   if (text1.length !== text2.length) return false;

//   const a = text1.split("").sort().join("");
//   const b = text2.split("").sort().join("");

//   return a === b;
// }

// console.log(checkContent("mitA13", "31Atim"));
// console.log(checkContent("mitA13", "32Atim"));

// TASK D

// const time = moment().format("HH:mm");

class Shop {
  constructor(kitob, daftar, qalam) {
    this.kitob = kitob;
    this.daftar = daftar;
    this.qalam = qalam;
  }
  vaqt() {
    return moment().format("HH:mm");
  }
  qoldiq() {
    const time = moment().format("HH:mm");

    console.log(
      `Soat ${this.vaqt()}da dokonda ${this.kitob} ta kitob, ${this.daftar} ta daftar va ${this.qalam} ta qalam qoldi`,
    );
  }
  sotish(nomi, soni) {
    if (this[nomi] === undefined) {
      console.log("Bunday mahsulot mavjud emas");
      return this;
    } else if (soni > this[nomi]) {
      console.log("Qoldiq yetarli emas");
      return this;
    } else {
      this[nomi] -= soni;

      console.log(`Soat ${this.vaqt()} da ${soni} ta ${nomi} sotildi`);
      return this;
    }
  }
  qabul(nomi, soni) {
    if (this[nomi] === undefined) {
      console.log("Bunday mahsulot mavjud emas");
      return this;
    } else {
      this[nomi] += soni;

      console.log(`Soat ${this.vaqt()} da ${soni} ta ${nomi} qabul qilindi.`);
      return this;
    }
  }
}
const shop1 = new Shop(3, 2, 3);

// shop1.sotish("qalam", 1);
// shop1.qabul("kitob", 2);
// shop1.qoldiq();
shop1.sotish("qalam", 1).qabul("kitob", 2).qoldiq();
