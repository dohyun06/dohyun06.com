import http from 'http';
import { Server } from 'socket.io';
import { instrument } from '@socket.io/admin-ui';
import express from 'express';

const app = express();

app.set('view engine', 'ejs');
app.set('views', /*__dirname + */ './views');
app.use('/public', express.static(/*__dirname+ */ './public'));
app.get('/', (_, res) => res.redirect('/info'));
app.get('/*', (_, res) => res.redirect('/info'));
app.get('/info', (_, res) => res.render('info'));
app.get('/project', (_, res) => res.render('project'));
app.get('/plan', (_, res) => res.render('plan'));

const https = http.createServer(app);

const wss = new Server(https, {
  cors: {
    origin: ['https://admin.socket.io'],
    credentials: true,
  },
});

instrument(wss, {
  auth: false,
});

wss.on('connection', (socket) => {
  socket.on('move', (render) => {
    location.href('./' + render);
  });
});

https.listen(3000, console.log(`Listening on http://localhost:3000`));
