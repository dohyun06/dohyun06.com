const socket = io();

const info = document.querySelector('#info');
const project = document.querySelector('#project');
const plan = document.querySelector('#play');

info.addEventListener('click', () => {
  socket.emit('move', '/info');
});
project.addEventListener('click', () => {
  socket.emit('move', '/project');
});
plan.addEventListener('click', () => {
  socket.emit('move', '/plan');
});
