# G17 — The University Ambassador Consortium (Demo Main Page)

This is a simple static main page to collect project submissions from country Chairpersons. It contains a brief form and a simulated upload flow.

Files added:
- `index.html` — landing page with the form and instructions
- `styles.css` — basic styling and responsive layout
- `script.js` — client-side form handling and simulated upload

Run locally (PowerShell):
```powershell
cd "path\to\this\folder"
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes:
- This is a static demo; the form submission is simulated. To accept real uploads, implement a backend endpoint (for example `POST /upload`) that accepts `multipart/form-data` and stores files securely.
- Consider adding authentication and size/type validation on the server.
