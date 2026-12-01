// Type coercion (automatic type conversion).
console.log("100" + 50);  // "10050" (string concatenation)
console.log("100" - 50);  // 50
console.log("100" * 2);   // 200
console.log("100" / 2);   // 50

// A switch is useful for one value matched against exact alternatives.
// break prevents execution from falling through to later cases.
{
  const switchDayExample = 2;
  switch (switchDayExample) {
    case 1:
      console.log("Monday");
      break;
    case 2:
      console.log("Tuesday");
      break;
    case 3:
      console.log("Wednesday");
      break;
    default:
      console.log("Invalid day");
  }
}

// Falsy values: false, 0, -0, 0n, "", null, undefined, NaN.
// Empty arrays and objects are truthy; check their contents/keys explicitly.

// Nullish coalescing uses its fallback only for null or undefined.
{
  const usernameExample = null;
  const displayNameExample = usernameExample ?? "Guest";
  console.log(displayNameExample); // Guest

  const ageExample = 0;
  console.log(ageExample ?? 18); // 0: zero is preserved
  console.log(ageExample || 18); // 18: || falls back for any falsy value

  const bioExample = "";
  console.log(bioExample ?? "No bio"); // ""
  console.log(bioExample || "No bio"); // "No bio"

  const primaryExample = null;
  const backupExample = undefined;
  const localExample = "127.0.0.1";
  console.log(primaryExample ?? backupExample ?? localExample);

  // ?? cannot be mixed directly with && or || without parentheses.
  const combinedExample = (null || undefined) ?? "Default";
  console.log(combinedExample);
}

// JS ENGINE vs. WINDOW OBJECT
// 1. A JavaScript engine (e.g., V8) executes JavaScript language features.
// 2. A browser provides host APIs such as window, document, and alert.
// `window` exists in browsers; it is not defined in Node.js.
// window.alert("Order placed!");
// window.setTimeout(() => {}, 1000);
// console.log(window.document);
