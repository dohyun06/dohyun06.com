const socket = io();

const main = document.querySelector('main');

socket.on('load', (list) => {
  for (let i; i < list.length; i++) {
    const item = main.appendChild('div');
    const title = item.appendChild('div');
    const detail = item.appendChild('div');
  }
});
