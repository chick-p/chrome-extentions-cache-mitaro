let lastHeaders: { [key: string]: string } = {};

chrome.webRequest.onHeadersReceived.addListener(
  (details) => {
    if (details.type !== 'main_frame' || details.tabId === -1) {
      return {};
    }

    if (details.responseHeaders) {
      const headers = details.responseHeaders.reduce((acc: { [key: string]: string }, header) => {
        const name = header.name.toLowerCase();
        if (name === 'age' || name === 'cache-control' || name === 'x-nextjs-cache') {
          acc[name] = header.value || 'N/A';
        }
        return acc;
      }, {});

      lastHeaders = headers;

      chrome.tabs.sendMessage(details.tabId, { headers }).catch(e => console.log(e));
    }
    return {};
  },
  { urls: ['<all_urls>'] },
  ['responseHeaders']
);

chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.sendMessage(activeInfo.tabId, { headers: lastHeaders }).catch(e => console.log(e));
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    chrome.tabs.sendMessage(tabId, { headers: lastHeaders }).catch(e => console.log(e));
  }
});
