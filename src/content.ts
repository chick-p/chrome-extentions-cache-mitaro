interface ResponseHeaders {
  [key: string]: string;
}

const createHeaderBox = (): HTMLElement => {
  const box = document.createElement('div');
  box.id = 'cache-mitaro-box';
  box.innerHTML = `
    <h3>Cache Mitaro</h3>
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

    if (ageEl) ageEl.textContent = headers['age'] || 'N/A';
    if (cacheControlEl) cacheControlEl.textContent = headers['cache-control'] || 'N/A';
    if (xNextjsCacheEl) xNextjsCacheEl.textContent = headers['x-nextjs-cache'] || 'N/A';
  }
  sendResponse({});
  return true;
});
