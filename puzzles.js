// ============================================================
// THE VAULT — puzzles.js
// This is the ONLY file you edit. Fix each function below.
// Save the file, then refresh index.html in your browser to re-scan.
// Locks open in order — you won't see Lock 4 until Lock 3 is cracked.
//
// Every lock below follows the same format:
//   GIVEN     -> what data/functions you're handed
//   TASK      -> what you need to make the function do
//   EXAMPLE   -> a real input -> output pair, so you know the target
//   HINT      -> a nudge if you're stuck, not the answer
// ============================================================

/* =========================================================
   LOCK 1 // THE GREETING CIPHER
   Concept: variables & template literals
   ---------------------------------------------------------
   GIVEN:   two parameters, name and level
   TASK:    return a single string built with a TEMPLATE LITERAL
            (backticks ` `, with ${ } to insert variables — not
            quotes and + signs)
   EXAMPLE: crackLock1("GHOST", 5)
            -> "AGENT GHOST // CLEARANCE LEVEL 5 // STATUS: INFILTRATING"
   HINT:    a template literal looks like `some text ${variable} more text`
   ========================================================= */
function crackLock1(name, level) {
  return `AGENT ${name} // CLEARANCE LEVEL ${level} // STATUS: INFILTRATING`;
}

/* =========================================================
   LOCK 2 // PACKET SWEEP
   Concept: array methods — filter() and reduce()
   ---------------------------------------------------------
   GIVEN:   packets, an array of numbers. Negative numbers are
            corrupted noise and should be ignored.
   TASK:    return the SUM of only the positive numbers.
   EXAMPLE: crackLock2([12, -5, 8, -100, 33, -7, 20])
            -> 73        (because 12 + 8 + 33 + 20 = 73)
   HINT:    packets.filter(p => p > 0) gives you only the positive
            ones. Then .reduce((sum, p) => sum + p, 0) adds them up.
   ========================================================= */
function crackLock2(packets) {
  return packets.filter(p => p > 0).reduce((sum, p) => sum + p, 0);
}

/* =========================================================
   LOCK 3 // BURIED CREDENTIALS
   Concept: destructuring
   ---------------------------------------------------------
   GIVEN:   intercepted, an object shaped like this:
              {
                user: { id: 42, creds: ["x9", "k2", "PASS-7Q2", "z1"] },
                meta: { timestamp: "redacted", region: "EU" }
              }
   TASK:    use destructuring to pull out the creds array from
            inside user, then return the ONE fragment in that
            array that starts with "PASS-".
   EXAMPLE: crackLock3(intercepted) -> "PASS-7Q2"
   HINT:    const { user: { creds } } = intercepted;  pulls creds
            straight out of the nested object in one line.
            creds.find(c => c.startsWith("PASS-")) finds the match.
   ========================================================= */
function crackLock3(intercepted) {
  const { user: { creds } } = intercepted;
  return creds.find(c => c.startsWith("PASS-"));
}

/* =========================================================
   LOCK 4 // THE KEYPAD
   Concept: closures
   ---------------------------------------------------------
   GIVEN:   nothing — you're writing crackLock4() from scratch.
   TASK:    crackLock4() must RETURN A FUNCTION called press(digit).
            Every time press() is called, it should:
              - remember every digit ever pressed (store it in an
                array that lives OUTSIDE press but INSIDE crackLock4
                — that's the closure part)
              - return true if the LAST 4 digits pressed are
                exactly 2, then 8, then 4, then 6, in that order
              - return false otherwise
   EXAMPLE: const press = crackLock4();
            press(9); press(9);
            press(2); press(8); press(4);
            press(6)   -> true   (last 4 presses were 2,8,4,6)
   HINT:    keep an array like `let history = [];` inside
            crackLock4(), push each digit to it inside press(),
            then check history.slice(-4) against [2, 8, 4, 6].
   ========================================================= */
function crackLock4() {
  let history = [];

  return function press(digit) {
    history.push(digit);
    return history.slice(-4).join("") === "2846";
  };
}

/* =========================================================
   LOCK 5 // CAESAR'S GHOST
   Concept: loops & string manipulation (NO .map() here!)
   ---------------------------------------------------------
   GIVEN:   str, an UPPERCASE string, and shift, a number.
   TASK:    shift every letter in str BACKWARD by "shift" positions
            in the alphabet (this is called decoding a Caesar
            cipher). If shifting goes past "A", wrap back around
            to "Z". Use a plain for-loop — not .map().
   EXAMPLE: crackLock5("VHFXULWB", 3) -> "SECURITY"
            (V shifted back 3 = S, H shifted back 3 = E, and so on)
   HINT:    str.charCodeAt(i) turns a letter into a number
            (e.g. "A" is 65). String.fromCharCode(65) turns a
            number back into a letter. If your shifted number
            drops below 65, add 26 to wrap it back into range.
   ========================================================= */
function crackLock5(str, shift) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i) - shift;

    if (code < 65) {
      code += 26;
    }

    result += String.fromCharCode(code);
  }

  return result;
}

/* =========================================================
   LOCK 6 // FIREWALL BYPASS
   Concept: ES6 classes & inheritance (extends, super)
   ---------------------------------------------------------
   GIVEN:   the Firewall class below, already built for you.
   TASK:    write a NEW class called Breach that:
              - EXTENDS Firewall
              - overrides the scan() method
              - inside its scan(), calls the parent's version
                with super.scan()
              - returns the parent's result + " -> BYPASSED"
   EXAMPLE: new Breach().scan()
            -> "STANDARD SCAN: NO ENTRY -> BYPASSED"
   HINT:    class Breach extends Firewall {
              scan() {
                const parentResult = super.scan();
                return `${parentResult} -> BYPASSED`;
              }
            }
   ========================================================= */
class Firewall {
  constructor() {
    this.active = true;
  }

  scan() {
    return "STANDARD SCAN: NO ENTRY";
  }
}

class Breach extends Firewall {
  scan() {
    const parentResult = super.scan();
    return `${parentResult} -> BYPASSED`;
  }
}

/* =========================================================
   LOCK 7 // THE RELAY CHAIN
   Concept: promises & async/await
   ---------------------------------------------------------
   GIVEN:   fakeRequest(fragment, delay), already written below.
            It simulates a network call that "resolves" with
            fragment after delay milliseconds.
   TASK:    complete crackLock7() as an ASYNC function. It must
            await three fakeRequest calls IN THIS ORDER —
            "K3Y-" (300ms), then "X7" (100ms), then "-9F" (500ms)
            — and return the three fragments joined into one
            string, in that same order, no matter how long each
            one takes to resolve.
   EXAMPLE: await crackLock7() -> "K3Y-X7-9F"
   HINT:    const a = await fakeRequest("K3Y-", 300);
            const b = await fakeRequest("X7", 100);
            const c = await fakeRequest("-9F", 500);
            return a + b + c;
   ========================================================= */
function fakeRequest(fragment, delay) {
  return new Promise((resolve) => setTimeout(() => resolve(fragment), delay));
}

async function crackLock7() {
  const a = await fakeRequest("K3Y-", 300);
  const b = await fakeRequest("X7", 100);
  const c = await fakeRequest("-9F", 500);

  return a + b + c;
}

/* =========================================================
   LOCK 8 // FINAL ASSEMBLY
   Concept: array/string methods
   ---------------------------------------------------------
   GIVEN:   fragments, an array of strings.
   TASK:    join them into one string separated by "-", and
            return the whole thing in UPPERCASE.
   EXAMPLE: crackLock8(["alpha", "beta", "gamma"])
            -> "ALPHA-BETA-GAMMA"
   HINT:    fragments.join("-") joins them.
            .toUpperCase() capitalizes the whole result.
   ========================================================= */
function crackLock8(fragments) {
  return fragments.join("-").toUpperCase();
}