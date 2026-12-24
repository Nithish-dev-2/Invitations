const http = require('http');

http.get('http://127.0.0.1:9222/json', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const tabs = JSON.parse(data);
    const target = tabs.find(t => t.url && t.url.includes('5173')) || tabs[0];
    console.log('Target tab:', target.title, target.url);
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    ws.on('open', () => {
      const code = `
        (() => {
          const g = document.querySelector("#gallery");
          const countdown = document.querySelector("section[aria-label*='Countdown']");
          const h2 = document.querySelector("#gallery h2");
          const stage = document.querySelector("#gallery .gallery-stage");
          const cards = document.querySelectorAll("#gallery [role='button']");
          return JSON.stringify({
            windowHeight: window.innerHeight,
            windowWidth: window.innerWidth,
            scrollY: window.scrollY,
            countdownRect: countdown ? countdown.getBoundingClientRect() : null,
            galleryRect: g ? g.getBoundingClientRect() : null,
            stageRect: stage ? stage.getBoundingClientRect() : null,
            h2Rect: h2 ? h2.getBoundingClientRect() : null,
            h2ParentRect: h2 ? h2.parentElement.getBoundingClientRect() : null,
            h2Visible: h2 ? getComputedStyle(h2).display + ", " + getComputedStyle(h2).visibility + ", " + getComputedStyle(h2).opacity : null,
            cardsCount: cards.length,
            firstCardRect: cards[0] ? cards[0].getBoundingClientRect() : null,
          }, null, 2);
        })()
      `;
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { expression: code, returnByValue: true }
      }));
    });
    ws.on('message', (msg) => {
      const resp = JSON.parse(msg);
      if (resp.id === 1) {
        console.log('DOM RESULT:', resp.result?.result?.value || resp);
        ws.close();
      }
    });
  });
}).on('error', err => console.error('HTTP error:', err.message));
