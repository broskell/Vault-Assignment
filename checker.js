// ============================================================
// VAULT CHECKER ENGINE — students do not need to read or edit this.
// It calls the functions you write in puzzles.js and checks the results.
// ============================================================

const LOCKS = [
  {
    id: 1,
    title: "LOCK 1 // THE GREETING CIPHER",
    concept: "Variables & Template Literals",
    desc:
`The mainframe greets every intruder with a personalized message.
Complete crackLock1(name, level) using a TEMPLATE LITERAL.
It must return exactly:
"AGENT <name> // CLEARANCE LEVEL <level> // STATUS: INFILTRATING"`,
    run() {
      const result = crackLock1("GHOST", 5);
      const expected = "AGENT GHOST // CLEARANCE LEVEL 5 // STATUS: INFILTRATING";
      return { pass: result === expected, got: result, expected };
    }
  },
  {
    id: 2,
    title: "LOCK 2 // PACKET SWEEP",
    concept: "Array methods (filter / reduce)",
    desc:
`Intercepted packets contain corrupted (negative) values mixed with
real ones. Complete crackLock2(packets) to return the SUM of only
the positive numbers in the array.`,
    run() {
      const packets = [12, -5, 8, -100, 33, -7, 20];
      const result = crackLock2(packets);
      const expected = 73;
      return { pass: result === expected, got: result, expected };
    }
  },
  {
    id: 3,
    title: "LOCK 3 // BURIED CREDENTIALS",
    concept: "Destructuring",
    desc:
`We intercepted a nested object of stolen creds. Use destructuring
inside crackLock3(intercepted) to reach the creds array, then return
the one fragment that starts with "PASS-".`,
    run() {
      const intercepted = {
        user: { id: 42, creds: ["x9", "k2", "PASS-7Q2", "z1"] },
        meta: { timestamp: "redacted", region: "EU" }
      };
      const result = crackLock3(intercepted);
      const expected = "PASS-7Q2";
      return { pass: result === expected, got: result, expected };
    }
  },
  {
    id: 4,
    title: "LOCK 4 // THE KEYPAD",
    concept: "Closures",
    desc:
`Old-school physical keypad. crackLock4() must return a function
press(digit) that remembers every digit pressed (closure!) and
returns true the moment the LAST 4 digits pressed equal [2, 8, 4, 6].
Any other sequence returns false.`,
    run() {
      const press = crackLock4();
      if (typeof press !== "function") {
        return { pass: false, got: "crackLock4() did not return a function", expected: "a function" };
      }
      press(9); press(9); press(2);
      const result = [press(8), press(4), press(6)];
      const finalResult = result[2];
      return {
        pass: finalResult === true,
        got: `press sequence result: ${finalResult}`,
        expected: "true after pressing 2, 8, 4, 6 in order"
      };
    }
  },
  {
    id: 5,
    title: "LOCK 5 // CAESAR'S GHOST",
    concept: "Loops, functions (no .map allowed!)",
    desc:
`Write crackLock5(str, shift) WITHOUT using .map(). Loop through
"str" yourself and shift each uppercase letter BACK by "shift"
positions in the alphabet (Caesar cipher decode), wrapping from
A back to Z if needed.`,
    run() {
      const result = crackLock5("VHFXULWB", 3);
      const expected = "SECURITY";
      return { pass: result === expected, got: result, expected };
    }
  },
  {
    id: 6,
    title: "LOCK 6 // FIREWALL BYPASS",
    concept: "ES6 Classes & inheritance (super)",
    desc:
`A Firewall class is already defined below in puzzles.js. Create a
class Breach that EXTENDS Firewall, overrides scan(), calls the
parent's scan() with super.scan(), and returns:
parent's result + " -> BYPASSED"`,
    run() {
      let instance;
      try {
        instance = new Breach();
      } catch (e) {
        return { pass: false, got: `error creating Breach: ${e.message}`, expected: "a working Breach class" };
      }
      const result = instance.scan();
      const expected = "STANDARD SCAN: NO ENTRY -> BYPASSED";
      return { pass: result === expected, got: result, expected };
    }
  },
  {
    id: 7,
    title: "LOCK 7 // THE RELAY CHAIN",
    concept: "Promises / async-await",
    desc:
`Three fake network requests are already written for you (fakeRequest).
Complete async function crackLock7() so it awaits all three IN ORDER
and returns their fragments joined together, regardless of each
request's delay.`,
    async run() {
      const result = await crackLock7();
      const expected = "K3Y-X7-9F";
      return { pass: result === expected, got: result, expected };
    }
  },
  {
    id: 8,
    title: "LOCK 8 // FINAL ASSEMBLY",
    concept: "Array/string methods",
    desc:
`Last one. crackLock8(fragments) receives an array of strings.
Join them with a "-" separator and return the result in UPPERCASE.`,
    run() {
      const fragments = ["alpha", "beta", "gamma"];
      const result = crackLock8(fragments);
      const expected = "ALPHA-BETA-GAMMA";
      return { pass: result === expected, got: result, expected };
    }
  }
];

const STORAGE_KEY = "vault_progress_v1";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors, non-critical
  }
}

function renderLocks(progress) {
  const container = document.getElementById("locks");
  container.innerHTML = "";

  LOCKS.forEach((lock, i) => {
    const solvedCount = LOCKS.filter(l => progress[l.id] === "pass").length;
    const isUnlocked = i === 0 || progress[LOCKS[i - 1].id] === "pass";
    const state = progress[lock.id]; // undefined | "pass" | "fail"

    const div = document.createElement("div");
    div.className = "lock" + (isUnlocked ? "" : " locked") + (state === "pass" ? " solved" : "");

    let statusClass = "status-locked";
    let statusText = "LOCKED";
    if (isUnlocked && state !== "pass") { statusClass = "status-locked"; statusText = "SCANNING"; }
    if (state === "pass") { statusClass = "status-pass"; statusText = "CRACKED"; }
    if (state === "fail") { statusClass = "status-fail"; statusText = "DENIED"; }

    div.innerHTML = `
      <div class="lock-head">
        <span class="lock-title">${lock.title}</span>
        <span class="lock-status ${statusClass}">${statusText}</span>
      </div>
      <div class="lock-desc">[${lock.concept}]\n${lock.desc}</div>
      <div class="lock-log" id="log-${lock.id}"></div>
    `;
    container.appendChild(div);
  });
}

async function runChecks() {
  const progress = loadProgress();

  for (const lock of LOCKS) {
    const prevSolved = lock.id === 1 || progress[LOCKS[lock.id - 2].id] === "pass";
    if (!prevSolved) break; // stop at first still-locked lock

    let outcome;
    try {
      outcome = await lock.run();
    } catch (e) {
      outcome = { pass: false, got: `runtime error: ${e.message}`, expected: "no error" };
    }
    progress[lock.id] = outcome.pass ? "pass" : "fail";
    lock._lastOutcome = outcome;
  }

  saveProgress(progress);
  renderLocks(progress);

  LOCKS.forEach(lock => {
    const logEl = document.getElementById(`log-${lock.id}`);
    if (!logEl || !lock._lastOutcome) return;
    const o = lock._lastOutcome;
    if (o.pass) {
      logEl.className = "lock-log";
      logEl.textContent = `> ACCESS GRANTED — output matched: ${JSON.stringify(o.got)}`;
    } else {
      logEl.className = "lock-log fail glitch";
      logEl.textContent = `> ACCESS DENIED\n> expected: ${JSON.stringify(o.expected)}\n> got:      ${JSON.stringify(o.got)}`;
    }
  });

  const solvedCount = LOCKS.filter(l => progress[l.id] === "pass").length;
  document.getElementById("meterText").textContent = `${solvedCount} / 8 LOCKS CRACKED`;
  document.getElementById("meterFill").style.width = `${(solvedCount / 8) * 100}%`;

  if (solvedCount === 8) {
    document.getElementById("finalPanel").classList.add("show");
    document.getElementById("finalMsg").textContent =
      "All 8 locks cracked. The vault is open. Screenshot this page and send it to your mentor.";
  }
}

runChecks();