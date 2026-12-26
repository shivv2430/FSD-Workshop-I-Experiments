const EventEmitter = require('events');


// Create an EventEmitter object
const events = new EventEmitter();

// Register greet event
events.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register exit event
events.on('exit', (code) => {
    console.log(`Exit event received with code ${code}`);
});

// Create a button-like event emitter
const button = new EventEmitter();

// Register click listeners
button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

// Start the program
console.log('1. Synchronous start');

// Trigger custom events
events.emit('greet', 'Student');
events.emit('exit', 0);

// Trigger click event
button.emit('click');

// Event loop callbacks
process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');