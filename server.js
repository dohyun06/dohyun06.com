import path from 'path';
import http from 'http';
import { Server } from 'socket.io';
import { instrument } from '@socket.io/admin-ui';
import express from 'express';

const app = express();
const __dirname = path.resolve();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, 'public')));
app.get('/', (_, res) => res.redirect('/info'));
app.get('/info', (_, res) => res.render('info'));
app.get('/project', (_, res) => res.render('project'));
app.get('/plan', (_, res) => res.render('plan'));
app.use((req, res, next) => {
  if (!['/info', '/project', '/plan'].includes(req.path)) {
    res.redirect('/info');
  } else {
    next();
  }
});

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

https.listen(3000, console.log(`Listening on http://localhost:3000`));
