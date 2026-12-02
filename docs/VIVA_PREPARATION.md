# LifeLink - HCI Demonstration and Viva Preparation

## 1. Project introduction

**LifeLink - Blood Donation System** is a responsive, browser-based web application prototype. It organizes demo donor profiles and blood requests so users can practise finding donor information, registering a volunteer profile, and tracking a request. It is a website, not a separate mobile application.

## 2. Problem and target users

When donor information is scattered across informal messages, users may struggle to find a matching blood group or understand what information is needed for a request. LifeLink demonstrates a more structured interface with searchable donor cards, clear filters, forms, and request status labels. Its intended users are caregivers or requesters, volunteer donors, and community volunteers.

## 3. Suggested live demonstration

1. **Find a donor:** Open *Find donors*, select `O-` and `Rawalpindi`, review the filtered result, and open *View contact*. Explain that the displayed profiles are fictional demo records and that real donor screening must be handled by a qualified medical service.
2. **Register a donor:** Open *Become a donor*, enter fictional classroom-safe details, complete the required consent, and submit. Point out the validation and success toast, then show the new profile in the donor directory.
3. **Create and update a request:** Open *Request blood*, submit a fictional request, find it in *Blood requests*, and use *Mark fulfilled*. Explain the visible status change and updated dashboard counters.

Avoid entering real patient details, real phone numbers, or sensitive personal information during the demonstration.

## 4. HCI concepts with examples

| Concept | Example in LifeLink |
|---|---|
| Visibility of system status | Dashboard counts, availability labels, request status badges, and toast messages. |
| Match with the real world | Familiar words such as donor, blood group, city, hospital, and request. |
| User control and freedom | Clear filters, reset forms, close dialogs, Escape-to-close, and delete locally created requests. |
| Consistency | Repeated navigation, colors, button styles, field labels, and card layouts. |
| Error prevention | Required fields, age and unit limits, date constraints, and demo-consent checks. |
| Recognition rather than recall | Visible filter labels, form hints, status chips, and clear quick actions. |
| Feedback | Success/error toasts, validation messages, and updated counters. |
| Accessibility | Semantic regions, associated labels, skip link, visible keyboard focus, and reduced-motion support. |
| Responsive design | Navigation, cards, and forms adapt to narrow screens. |

## 5. Norman's design principles

- **Discoverability:** Dashboard actions make it clear that users can find a donor, become a donor, or create a request.
- **Feedback:** Saving a form displays a confirmation and updates visible counts.
- **Affordances:** Buttons appear pressable, text fields look editable, and dropdowns suggest selection.
- **Signifiers:** Labels, borders, button styling, and status chips communicate how controls should be used.
- **Mapping:** Donor filters are grouped directly above the donor results they control.
- **Constraints:** Required fields, valid ranges, and date limits prevent common input errors.
- **Conceptual model:** The user can understand the basic flow: search or register, review the information, then coordinate through a qualified medical center.

## 6. Technology and data explanation

The project uses HTML5, CSS3, and vanilla JavaScript. Donor and request demo records are stored in browser `localStorage`; there is no backend or shared database. This was chosen to keep the classroom prototype easy to run without API keys or installation steps. Clearing the browser's local storage resets the demo records.

## 7. Usability testing explanation

The assignment requires three real participants. Ask each participant to perform the same four tasks in the included `usability_testing/PARTICIPANT_TESTING_GUIDE.md`. Record success, partial completion, failure, time, errors, hesitation, assistance, comments, and satisfaction using one participant record sheet per person. Compare the observations, identify a repeated difficulty, make at least one change, and retest that interaction. Do not claim the test is complete until three people have actually participated.

## 8. Limitations and safety

LifeLink is an academic front-end prototype, not a live blood bank or emergency service. Sample profiles and requests are fictional. The site does not verify donor identity, donor eligibility, blood type, availability, compatibility, or hospital requests, and it does not arrange transfusions. All real medical decisions must be made by qualified healthcare professionals and licensed services.

## 9. Possible viva questions

**Why did you choose a web application?** The assignment asks for a working website, so the interface is built for browsers and adapts to desktop and mobile screens.

**Why is there no backend?** The assignment permits realistic sample data when a backend is not implemented. `localStorage` provides persistence for the local classroom demonstration.

**What happens if the user enters incomplete information?** Required controls and browser validation identify missing or invalid fields, and the user can correct them before saving.

**How is the system responsive?** CSS breakpoints change navigation, grids, cards, and form layouts to fit smaller screens.

**What remains before final submission?** Run and test the website in the target browser, capture live screenshots, conduct usability testing with three real participants, implement a feedback-based improvement, and update the report with the real results.
