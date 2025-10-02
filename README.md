# COMP3123 Lab Test 1 — 101421575

**Course:** COMP3123 — Full Stack Development I  
**Student:** 101421575  
**Term / Section:** XLIST Fall 2025 — COMP3123‑0001  
**Deadline:** Thursday, Oct 2, 2025 @ 8:00 PM

---

## Project Structure

```
101421575_comp3123_labtest1/
├── Q1/
│   └── lowerCaseWords.js
├── Q2/
│   └── callbacks.js
├── Q3/
│   ├── add.js
│   └── remove.js
├── .gitignore
├── package.json
├── README.md
└── Screenshots.md
```

---

## How to Run

1) Ensure you have **Node.js 18+** installed  
2) From this folder:
```bash
npm run q1         # runs Q1 lowerCaseWords demo
npm run q2         # runs Q2 resolved/rejected promises demo
npm run add-logs   # runs Q3 - create Logs & 10 files
npm run remove-logs# runs Q3 - remove all files & Logs folder
npm run demo       # runs all of the above in sequence
```

---

## Q1 — ES6 Features (`lowerCaseWords`)

- Takes a mixed array and returns a **Promise**
- Resolves with only lower‑cased strings (filters out non‑strings)
- Rejects if input is not an array

**File:** `Q1/lowerCaseWords.js`

---

## Q2 — Promises (`callbacks.js`)

- `resolvedPromise()` → resolves a message after **500ms**
- `rejectedPromise()` → rejects an **Error** after **500ms**
- Both are called separately; results handled with `.then`/`.catch`

**File:** `Q2/callbacks.js`

---

## Q3 — File Module (Node `fs` & `path`)

- `add.js`  
  - Creates `Logs/` (if missing), `process.chdir('Logs')`, creates **10** files, prints names
- `remove.js`  
  - Deletes all files in `Logs/` (if present), prints names, removes `Logs/`

**Folder:** `Q3/`

---

## Submission (D2L)

- **ZIP** this folder as `101421575_comp3123_labtest1.zip`
- Upload:
  - ZIP file
  - **GitHub repo link** (make repo **public after** the deadline)
  - **Screenshots** PDF/DOCX (use `Screenshots.md` as your checklist)

---

## GitHub Repo Steps

```bash
# from parent dir that contains this project folder
cd 101421575_comp3123_labtest1
git init
git add .
git commit -m "COMP3123 Lab Test 1 - 101421575"
git branch -M main
# Create a PRIVATE repo on GitHub named: 101421575_comp3123_labtest1
git remote add origin https://github.com/<your-username>/101421575_comp3123_labtest1.git
git push -u origin main
```

After **Oct 2, 2025 8:00 PM**, make the repo **Public** (Settings → General → Change visibility).

---

## Notes
- Follow ES6 where applicable
- Tested on Node 18.x
