// 1. Оголосити значення різних типів
const sampleNumber = 42;
const sampleString = "Hello, world!";
const sampleBoolean = true;
const sampleArray = [1, 2, 3];
const sampleUser = { name: "Wanda", role: "Avenger" };

console.log("=== 1. Типи даних ===");
console.log("sampleNumber:", sampleNumber, "| typeof:", typeof sampleNumber);
console.log("sampleString:", sampleString, "| typeof:", typeof sampleString);
console.log("sampleBoolean:", sampleBoolean, "| typeof:", typeof sampleBoolean);
console.log(
  "sampleArray:",
  sampleArray,
  "| typeof:",
  typeof sampleArray,
  "| Array.isArray:",
  Array.isArray(sampleArray),
);
console.log("sampleUser:", sampleUser, "| typeof:", typeof sampleUser);

// 2. Порівняти повторне присвоєння й мутацію
let primitiveCounter = 10;
const userProfile = { name: "Wanda", level: 1 };

console.log("\n2. Порівняння повторного присвоєння та мутації ");
console.log("primitiveCounter ДО повторного присвоєння:", primitiveCounter);
primitiveCounter = 25;
console.log("primitiveCounter ПІСЛЯ повторного присвоєння:", primitiveCounter);

console.log("userProfile ДО мутації:", { ...userProfile });
userProfile.level = 2;
console.log("userProfile ПІСЛЯ мутації:", userProfile);

// 3. Відформатувати число
const price = 11.037;
const formattedPrice = price.toFixed(2);

console.log("\n3. Форматування числа (toFixed)");
console.log(
  "formattedPrice:",
  formattedPrice,
  "| typeof:",
  typeof formattedPrice,
);

// 4. Показати числові граничні випадки
const invalidNumericString = "abc123";
const notANumber = Number(invalidNumericString);

console.log("\n4. Граничний випадок NaN ");
console.log(
  "notANumber:",
  notANumber,
  "| Number.isNaN:",
  Number.isNaN(notANumber),
);

// У JavaScript пряме додавання Number і BigInt заборонене і видає TypeError,оскільки це різні числові
// типи з різною точністю і правилами перетворення, тому такий вираз не запускається без обробки помилки.

// 5. Виконати операцію з BigInt
const initialBigInt = 123n;
const updatedBigInt = initialBigInt + 1n;

console.log("\n5. Операція з BigInt ");
console.log("initialBigInt:", initialBigInt);
console.log("updatedBigInt (123n + 1n):", updatedBigInt);
