const byId = (id) => document.getElementById(id);
const setOut = (el, msg, isError = false) => {
  el.textContent = msg;
  el.classList.toggle('error', !!isError);
};

// 1) Immediate greeting with rejection if empty
/*
Problem: We first have an input field asking for the user’s name. Create a Promise that rejects if that input field is empty, and resolves with the input, greeting the user with “good day, <name of user here>!” on the DOM
*/
const greetImmediate = (name) => new Promise((resolve, reject) => {
  const trimmed = (name || '').trim();
  if (!trimmed) return reject('Input is empty');
  resolve(`good day, ${trimmed}!`);
});

byId('btn1').addEventListener('click', async () => {
  const name = byId('name1').value;
  const out = byId('out1');
  setOut(out, '');
  try {
    const msg = await greetImmediate(name);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 2) Greeting after 5 seconds with rejection if empty
/*
Problem: We first have an input field asking for the user’s name. Create a Promise that rejects if that input field is empty, and resolves after 5 seconds with the input, greeting the user with “good day, <name of user here>!” on the DOM.
*/
const greetAfterDelay = (name, ms) => new Promise((resolve, reject) => {
  const trimmed = (name || '').trim();
  if (!trimmed) return reject('Input is empty');
  setTimeout(() => resolve(`good day, ${trimmed}!`), ms);
});

byId('btn2').addEventListener('click', async () => {
  const name = byId('name2').value;
  const out = byId('out2');
  setOut(out, 'Waiting 5 seconds...');
  try {
    const msg = await greetAfterDelay(name, 5000);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 3) Greeting after 7 seconds with rejection if empty
/*
Problem: We first have an input field asking for the user’s name. Create a Promise that rejects if that input field is empty, and resolves after 7 seconds with the input, greeting the user with “good day, <name of user here>!” on the DOM. 
*/
byId('btn3').addEventListener('click', async () => {
  const name = byId('name3').value;
  const out = byId('out3');
  setOut(out, 'Waiting 7 seconds...');
  try {
    const msg = await greetAfterDelay(name, 7000);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 4) Uppercase greeting; reject if empty
/*
Problem: We first have an input field asking for the user’s name. Create a Promise that rejects if that input field is empty, and resolves with the input being in uppercase format, greeting the user with “good day, <name of user here>!” on the DOM. 
*/
const greetUppercase = (name) => new Promise((resolve, reject) => {
  const trimmed = (name || '').trim();
  if (!trimmed) return reject('Input is empty');
  resolve(`good day, ${trimmed.toUpperCase()}!`);
});

byId('btn4').addEventListener('click', async () => {
  const name = byId('name4').value;
  const out = byId('out4');
  setOut(out, '');
  try {
    const msg = await greetUppercase(name);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 5) Uppercase greeting; reject if empty or < 5 chars
/*
Problem: We first have an input field asking for the user’s name. Create a Promise that rejects if that input field is empty and is less than five characters, and resolves with the input being in uppercase format, greeting the user with “good day, <name of user here>!” on the DOM. 
*/
const greetUppercaseMinLen = (name) => new Promise((resolve, reject) => {
  const trimmed = (name || '').trim();
  if (!trimmed) return reject('Input is empty');
  if (trimmed.length < 5) return reject('Input must be at less than 5 characters');
  resolve(`good day, ${trimmed.toUpperCase()}!`);
});

byId('btn5').addEventListener('click', async () => {
  const name = byId('name5').value;
  const out = byId('out5');
  setOut(out, '');
  try {
    const msg = await greetUppercaseMinLen(name);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 6) Reverse greeting; reject if empty or < 5 chars
/*
Problem: We first have an input field asking for the user’s name. Create a Promise that rejects if that input field is empty and is less than five characters, and resolves with the input being in reversed format, greeting the user with “good day, <name of user here>!” on the DOM. 
*/
const greetReversedMinLen = (name) => new Promise((resolve, reject) => {
  const trimmed = (name || '').trim();
  if (!trimmed) return reject('Input is empty');
  if (trimmed.length < 5) return reject('Input must be at least 5 characters');
  const reversed = trimmed.split('').reverse().join('');
  resolve(`good day, ${reversed}!`);
});

byId('btn6').addEventListener('click', async () => {
  const name = byId('name6').value;
  const out = byId('out6');
  setOut(out, '');
  try {
    const msg = await greetReversedMinLen(name);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 7) Square integer; reject if not integer
/*
Problem: We first have an input field asking the user to input a number. Create a Promise that rejects if the inputted value is not an integer and resolves with the integer input being squared, printing the string “<number inputted> is <squared number> when doubled ” on the DOM. 
*/
const squareInteger = (value) => new Promise((resolve, reject) => {
  const num = Number(value);
  if (!Number.isInteger(num)) return reject('Value is not an integer');
  const squared = num * num;
  resolve(`${num} is squared ${squared}.`);
});

byId('btn7').addEventListener('click', async () => {
  const value = byId('num7').value;
  const out = byId('out7');
  setOut(out, '');
  try {
    const msg = await squareInteger(value);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 8) Cube integer after 5s; reject if not integer
/*
Problem: We first have an input field asking the user to input a number. Create a Promise that rejects if the inputted value is not an integer and resolves after 5 seconds with the integer input being cubed, printing the string “<number inputted> is <cubed number> when cubed” on the DOM. 
*/
const cubeIntegerAfterDelay = (value, ms) => new Promise((resolve, reject) => {
  const num = Number(value);
  if (!Number.isInteger(num)) return reject('Value is not an integer');
  setTimeout(() => {
    const cubed = num * num * num;
    resolve(`${num} is ${cubed} when cubed`);
  }, ms);
});

byId('btn8').addEventListener('click', async () => {
  const value = byId('num8').value;
  const out = byId('out8');
  setOut(out, 'Waiting 5 seconds...');
  try {
    const msg = await cubeIntegerAfterDelay(value, 5000);
    setOut(out, msg);
  } catch (e) {
    setOut(out, String(e), true);
  }
});

// 9) Validate number between 1 and 10 with 3-attempt lockout
/*
Problem: We first have an input field asking the user to input a number. Create a Promise that rejects if the inputted value is not between 1 and 10 and resolves by printing the string “Yes <number inputted> is between 1 and 10” on the DOM. If the user fails three times to give a number between 1 and 10, we’ll just print “You already failed three times, so no chances anymore”. 
*/
let failures = 0;
const inRange1to10 = (value) => new Promise((resolve, reject) => {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 1 || num > 10) return reject('Not between 1 and 10');
  resolve(`Yes ${num} is between 1 and 10`);
});

byId('btn9').addEventListener('click', async () => {
  const value = byId('num9').value;
  const out = byId('out9');
  if (failures >= 3) {
    setOut(out, 'You already failed three times, so no chances anymore', true);
    return;
  }
  try {
    const msg = await inRange1to10(value);
    setOut(out, msg);
    failures = 0; 
  } catch (e) {
    failures += 1;
    if (failures >= 3) {
      setOut(out, 'You already failed three times, so no chances anymore', true);
    } else {
      setOut(out, String(e), true);
    }
  }
});
