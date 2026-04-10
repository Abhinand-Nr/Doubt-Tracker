const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  if (!fs.existsSync('screenshots')) {
    fs.mkdirSync('screenshots');
  }

  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  
  // Faculty Flow
  const facultyContext = await browser.createBrowserContext();
  const facultyPage = await facultyContext.newPage();
  await facultyPage.setViewport({ width: 1280, height: 800 });
  await facultyPage.goto('https://doubt-tracker-one.vercel.app/');
  
  // Landing Page Screenshot
  await new Promise(r => setTimeout(r, 2000));
  await facultyPage.screenshot({ path: 'screenshots/landing.png' });

  // Join as Faculty
  console.log('Joining as Faculty...');
  await facultyPage.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button h2'));
    const facultyBtn = btns.find(el => el.textContent.includes('Join as Faculty')).parentElement;
    facultyBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 1000));
  await facultyPage.type('input[placeholder="Enter your name"]', 'Dr. Sharma');
  
  await facultyPage.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const createBtn = btns.find(btn => btn.textContent.includes('Create Room'));
    createBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 3000));
  
  // Get Room ID
  const roomId = await facultyPage.evaluate(() => {
    const roomSpan = document.querySelector('.tracking-\\[0\\.25em\\]') || document.querySelector('p.tracking-\\[0\\.2em\\]');
    return roomSpan ? roomSpan.textContent.trim() : null;
  });
  console.log('Room ID:', roomId);
  
  if (!roomId) {
    console.error('Room ID not found!');
    await browser.close();
    return;
  }

  // Student 1 Flow
  console.log('Student 1 joining...');
  const student1Context = await browser.createBrowserContext();
  const student1Page = await student1Context.newPage();
  await student1Page.setViewport({ width: 1280, height: 800 });
  await student1Page.goto('https://doubt-tracker-one.vercel.app/');
  
  await new Promise(r => setTimeout(r, 1000));
  await student1Page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button h2'));
    const studentBtn = btns.find(el => el.textContent.includes('Join as Student')).parentElement;
    studentBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 1000));
  await student1Page.type('input[placeholder="Enter your name"]', 'Abhinand Nair');
  await student1Page.type('input[placeholder="e.g. ABC123"]', roomId);
  
  await student1Page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const joinBtn = btns.find(btn => btn.textContent.includes('Join Room'));
    joinBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 3000));
  
  // Post doubt 1
  await student1Page.type('textarea', 'How does the setState function ensure the component re-renders properly in React?');
  await student1Page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const postBtn = btns.find(btn => btn.textContent.includes('Post'));
    postBtn.click();
  });
  await new Promise(r => setTimeout(r, 2000));

  // Student 2 Flow
  console.log('Student 2 joining...');
  const student2Context = await browser.createBrowserContext();
  const student2Page = await student2Context.newPage();
  await student2Page.setViewport({ width: 1280, height: 800 });
  await student2Page.goto('https://doubt-tracker-one.vercel.app/');
  
  await new Promise(r => setTimeout(r, 1000));
  await student2Page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button h2'));
    const studentBtn = btns.find(el => el.textContent.includes('Join as Student')).parentElement;
    studentBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 1000));
  await student2Page.type('input[placeholder="Enter your name"]', 'Arjun Reddy');
  await student2Page.type('input[placeholder="e.g. ABC123"]', roomId);
  
  await student2Page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const joinBtn = btns.find(btn => btn.textContent.includes('Join Room'));
    joinBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 3000));
  
  // Post doubt 2
  await student2Page.type('textarea', 'Can we use multiple state variables instead of one single object?');
  await student2Page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const postBtn = btns.find(btn => btn.textContent.includes('Post'));
    postBtn.click();
  });
  await new Promise(r => setTimeout(r, 2000));

  // Capture Screenshots
  console.log('Capturing screenshots...');
  await student1Page.screenshot({ path: 'screenshots/student.png' });
  await facultyPage.screenshot({ path: 'screenshots/faculty.png' });

  await browser.close();
  console.log('Done.');
})();
