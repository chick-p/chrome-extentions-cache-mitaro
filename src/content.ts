interface ResponseHeaders {
  [key: string]: string;
}

const createHeaderBox = (): HTMLElement => {
  const box = document.createElement('div');
  box.id = 'cache-mitaro-box';
  box.innerHTML = `
    <div id="cache-mitaro-header-row" style="display: flex; align-items: center; justify-content: space-between;">
      <h3 style="font-weight: bold;">Cache Mitaro</h3>
      <p><strong>Source:</strong> <span id="cache-mitaro-cache-source">N/A</span></p>
    </div>
    <p><strong>Age:</strong> <span id="cache-mitaro-age">N/A</span></p>
    <p><strong>X-Nextjs-Cache:</strong> <span id="cache-mitaro-x-nextjs-cache">N/A</span></p>
    <p><strong>Cache-Control:</strong> <span id="cache-mitaro-cache-control">N/A</span></p>
  `;
  document.body.appendChild(box);
  return box;
};

let headerBox = document.getElementById('cache-mitaro-box');
if (!headerBox) {
  headerBox = createHeaderBox();
}

chrome.runtime.onMessage.addListener((message: { headers: ResponseHeaders }, sender, sendResponse) => {
  if (message.headers) {
    const headers = message.headers;
    const ageEl = document.getElementById('cache-mitaro-age');
    const cacheControlEl = document.getElementById('cache-mitaro-cache-control');
    const xNextjsCacheEl = document.getElementById('cache-mitaro-x-nextjs-cache');
    const cacheSourceEl = document.getElementById('cache-mitaro-cache-source');
    const boxEl = document.getElementById('cache-mitaro-box');

    if (cacheSourceEl) {
      if (headers['age']) {
        cacheSourceEl.textContent = 'Google';
        if (boxEl) {
          boxEl.style.backgroundColor = '#4285F4'; // Google Blue
          boxEl.style.color = '#FFFFFF'; // White text for contrast
        }
      } else if (headers['x-nextjs-cache'] === 'HIT') {
        cacheSourceEl.textContent = 'Next.js';
        if (boxEl) {
          boxEl.style.backgroundColor = '#000000'; // Next.js Black
          boxEl.style.color = '#FFFFFF'; // White text for contrast
        }
      } else {
        cacheSourceEl.textContent = 'No';
        if (boxEl) {
          boxEl.style.backgroundColor = '#FFFFFF'; // White
          boxEl.style.color = '#000000'; // Black text for contrast
        }
      }
    }

    if (ageEl) ageEl.textContent = headers['age'] || 'N/A';
    if (cacheControlEl) cacheControlEl.textContent = headers['cache-control'] || 'N/A';
    if (xNextjsCacheEl) xNextjsCacheEl.textContent = headers['x-nextjs-cache'] || 'N/A';
  }
  sendResponse({});
  return true;
});
