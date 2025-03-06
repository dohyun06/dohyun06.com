import path from 'path';
import http from 'http';
import { Server } from 'socket.io';
import { instrument } from '@socket.io/admin-ui';
import express from 'express';
import dotenv from 'dotenv';
import prisma from './db/prisma.js';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { exec } from 'child_process';

dotenv.config();

const app = express();
const __dirname = path.resolve();
// npx prisma studio
const projects = await prisma.project.findMany();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, 'public')));
app.get('/', (_, res) => res.redirect('/info'));
app.get('/info', (_, res) => res.render('info'));
app.get('/project', (_, res) => res.render('projects'));
app.get('/plan', (_, res) => res.render('plan'));
projects.map((project) => {
  app.get(`/project/${project.title}`, (_, res) => res.render('project'));
});
// app.get('/*', (_, res) => res.redirect('/info'));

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
  socket.on('projects', () => socket.emit('loadProjects', projects));

  socket.on('project', async (project) => {
    socket.emit(
      'loadProject',
      await prisma.project.findMany({
        where: { title: project },
        select: {
          title: true,
          detail: true,
          tags: true,
        },
      })
    );
  });

  socket.on('timetable', async () => {
    let subjects = [];

    // exec(
    //   `"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --remote-debugging-port=9222 --user-data-dir="C:\\chromeCookie"`
    // );
    // const option = new chrome.Options();
    // option.options_['debuggerAddress'] = '127.0.0.1:9222';
    // const driver = await new Builder().forBrowser('chorme').setChromeOptions(option).build();

    const driver = await new Builder().forBrowser(Browser.CHROME).build();

    try {
      await driver.get('https://account.everytime.kr/login');
      await driver.wait(until.elementLocated(By.name('id')), 10000);

      const id = driver.findElement(By.name('id'));
      const actions = driver.actions({ async: true });
      await actions.move({ origin: id }).click().perform();
      await driver.actions().sendKeys('hyun4you2006').perform();

      const pw = driver.findElement(By.name('password'));
      await actions.move({ origin: pw }).click().perform();
      await driver.actions().sendKeys('7rlaehgus7').perform();

      const login = driver.findElement(By.xpath('/html/body/div[1]/div/form/input'));
      await actions.move({ origin: login }).click().perform();

      await driver.wait(until.elementLocated(By.xpath('//*[@id="logo"]')), 10000);
      await driver.get('https://everytime.kr/timetable');
      await driver.wait(until.elementLocated(By.className('subject')), 10000);

      const td = await driver.findElements(By.css('table.tablebody tbody tr td'));
      for (let i = 0; i < td.length; i++) {
        const subjectsName = await td[i].findElements(By.css('h3'));
        const subjectsCss = await td[i].findElements(By.css('div.subject'));
        subjects.push([]);
        for (let j = 0; j < subjectsName.length; j++) {
          subjects[i].push([
            await subjectsName[j].getText(),
            (parseFloat((await subjectsCss[j].getCssValue('top')).slice(0, -2)) - 450) / 50 + 9,
            (parseFloat((await subjectsCss[j].getCssValue('height')).slice(0, -2)) - 1) / 50,
          ]);
        }
      }
    } finally {
      await driver.quit();
    }

    socket.emit('loadTimetable', subjects);
  });

  socket.on('plan', async () => {
    socket.emit(
      'loadPlan',
      await prisma.plan.findMany({
        select: {
          goal: true,
        },
      })
    );
  });
});

https.listen(3000, console.log(`Listening on http://localhost:3000`));
