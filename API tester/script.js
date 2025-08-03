const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', async () => {
    const method = document.getElementById('method').value;
    const url = document.getElementById('url').value;
    const bodyText = document.getElementById('body').value;
    const output = document.getElementById('responseOutput');

    output.textContent = 'Loading...';

    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };


        if (method !== 'GET' && method !== 'DELETE' && bodyText.trim() !== '') {
            options.body = bodyText;
        }

        const startTime = performance.now();
        const res = await fetch(url, options);
        const time = performance.now() - startTime;

        const contentType = res.headers.get('content-type');
        let responseBody;

        if (contentType && contentType.includes('application/json')) {
            const json = await res.json();
            responseBody = JSON.stringify(json, null, 2);
        } else {
            responseBody = await res.text();
        }

        output.textContent = `✅ Status: ${res.status} (${res.statusText})\n⏱️ Time: ${Math.round(time)}ms\n\n${responseBody}`;
    } catch (err) {
        output.textContent = `❌ Error: ${err.message}`;
    }
});