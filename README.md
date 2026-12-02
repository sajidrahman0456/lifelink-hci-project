# LifeLink - Blood Donation Network (HCI Semester Project)

LifeLink is a responsive, interactive **web application** created for the Human-Computer Interaction semester project. It is not a mobile app. The interface adapts to smaller screens, but the project is a browser-based website.

## 1. Requirements

- Visual Studio Code
- A modern browser (Chrome, Edge, or Firefox)
- Python 3 **or** the VS Code Live Server extension

No database, Node.js, paid service, or API key is required.

## 2. Run the website in VS Code

### Option A - Python local server (recommended)

1. Extract the ZIP file.
2. Open the extracted `HCI_Project_Muhammad_Ibrahim_Hashmi_8375` folder in VS Code.
3. Open **Terminal > New Terminal**.
4. Run:

   ```bash
   python -m http.server 5500
   ```

   On some Windows installations, use `py -m http.server 5500` instead.

5. Open this address in your browser:

   ```text
   http://localhost:5500
   ```

6. To stop the server, return to the terminal and press `Ctrl + C`.

### Option B - VS Code Live Server

1. Install the **Live Server** extension by Ritwick Dey.
2. Open `index.html` in VS Code.
3. Right-click the editor and choose **Open with Live Server**.

## 3. Main features

- Dashboard with live counts for donor profiles, open urgent requests, and fulfilled requests.
- Donor directory with keyword search and blood-group, city, and availability filters.
- Donor registration with required-field checks, input hints, and local persistence.
- Blood request form with date, urgency, units, and contact fields.
- Request board with blood group, city, priority, and status filters.
- Actions to view demo contact details, copy a contact number, mark requests fulfilled, and delete locally created requests.
- Feedback messages, confirmation prompts, keyboard-accessible modal, and responsive navigation.
- About page describing the workflow and HCI concepts.
- Welcome popup shown when the page finishes loading, with download links for the project report (`docs/Project_Report.pdf` and `.docx`). Close it with the X button, the Esc key, or by clicking outside it. Keep the `docs/` folder in the repository so the download links work.

## 4. Data and privacy

This is a **front-end academic prototype**. Donor and request records are saved in the current browser using `localStorage`. They are not uploaded to a server and are not shared between devices or browsers. The initial records are fictional sample data for demonstration. Contact numbers are intentionally masked placeholders.

Do not enter real patient, donor, or other sensitive personal information. Do not use this prototype for a real medical emergency. Donor eligibility, identity, blood type compatibility, and transfusion decisions must be checked by qualified healthcare professionals and a licensed blood bank.

To reset the demo data, open the browser developer tools, select **Application / Storage > Local Storage** for `localhost`, and delete these keys:

- `lifelink.demo.donors.v1`
- `lifelink.demo.requests.v1`

Refresh the page to restore the sample records.

## 5. Project structure

```text
HCI_Project_Muhammad_Ibrahim_Hashmi_8375/
├── index.html
├── styles.css
├── app.js
├── README.md
├── assets/
│   └── lifelink-mark.svg
└── docs/
    ├── Project_Report.docx
    ├── Project_Report.pdf
    ├── TESTING_RESULTS.md
    ├── VIVA_PREPARATION.md
    ├── wireframes/
    ├── screenshots/
    └── usability_testing/
        ├── PARTICIPANT_TESTING_GUIDE.md
        └── Usability_Test_Record_Template.docx
```

## 6. Suggested demonstration tasks

1. Open **Find donors**, choose blood group `O-`, choose city `Rawalpindi`, and inspect the filtered donor card.
2. Open **Become a donor**, complete the form with classroom-safe demo information, accept the demo consent, and save the profile. Confirm it appears in the directory.
3. Open **Request blood**, submit a classroom demonstration request, then open **Blood requests** and filter the board. Mark the new request as fulfilled.
4. Open a donor's **View contact** dialog, test the safety message, and close it with the close button or Escape.

## 7. HCI features to explain in the viva

- **Visibility of system status:** dashboard totals, availability labels, open/fulfilled badges, and toast feedback.
- **Match between system and real world:** familiar words such as donor, blood group, hospital, city, and request.
- **User control and freedom:** clear/reset filters, reset forms, close dialogs, and delete locally created requests.
- **Consistency and standards:** common button styles, repeated form patterns, navigation, colors, and icon treatment.
- **Error prevention:** required fields, minimum/maximum values, date constraints, and demo consent.
- **Recognition rather than recall:** visible filter labels, hints, status badges, and clear next-step actions.
- **Flexibility and efficiency:** combined keyword and dropdown filters, plus quick actions from the dashboard.
- **Aesthetic and minimalist design:** focused cards, short instructions, clear hierarchy, and limited use of urgent color.
- **Accessibility:** semantic landmarks, labels, skip link, keyboard focus, Escape-to-close dialog, reduced-motion support, and live result/feedback regions.
- **Responsive design:** navigation, cards, grids, and forms reflow for tablet and mobile viewport widths.

## 8. Verification and usability testing

`docs/TESTING_RESULTS.md` records the source checks completed during preparation and a manual browser checklist to complete after extraction. The JavaScript syntax check and offline structural checks passed; full interactive browser verification has not been completed here.

The assignment also requires usability testing with **three real participants**. The included testing guide and one-page-per-participant record template are prepared for those sessions. Ask three classmates or volunteers to complete the same tasks, record their actual comments and completion results, make at least one improvement based on the evidence, and update the report. Do not present invented feedback as participant feedback.

The PNG files in `docs/screenshots/` are static layout previews, not screenshots of a live running browser. Capture live screenshots after launching the website locally and add them to the report if required.

## 9. Troubleshooting

- If the page is blank, check that the server is running and open `http://localhost:5500` (not the ZIP file itself).
- If changes do not appear, refresh the browser with `Ctrl + F5`.
- If saved records do not persist, allow local storage for the local website and avoid private browsing mode.
- If the browser asks for clipboard permission, allow it or copy the displayed demo number manually.

---

**Project type:** Responsive web application  
**Technology:** HTML5, CSS3, Vanilla JavaScript, Browser localStorage  
**Backend:** Not implemented (permitted by the assignment; realistic sample data is used)

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `lifelink-hci-project`).
2. Upload the **contents** of this folder so that `index.html` is at the repository root (or push it with git).
3. Open **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then click **Save**.
5. After a minute, your site is live at `https://<your-username>.github.io/<repository-name>/`.

All file paths in the site are relative, so it works under the repository sub-path without changes.
