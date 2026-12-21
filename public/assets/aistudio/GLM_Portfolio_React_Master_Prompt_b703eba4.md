# MASTER PROMPT — BUILD MY COMPLETE PROFESSIONAL PORTFOLIO (REACT FRONTEND)

Act as a senior product designer, UX/UI designer, frontend architect, and React engineer. Build a complete, polished, responsive, interactive personal portfolio website for **Mohammad Saiful Islam**, a final-year Computer Science undergraduate applying for six-month internships in Malaysia.

**Do not produce only a design description, wireframe, mockup image, or code snippet. Build the entire runnable React frontend inside this GLM/Z.ai workspace and open its live interactive preview, if the workspace supports it.** Work autonomously from this specification; do not stop to ask for design decisions. Use the provided real content and realistic, explicitly identified demo content only wherever necessary. The objective is to let me navigate and assess the whole website inside GLM before any production deployment.

## 1. Product purpose and professional positioning

Create a personal brand that feels like an accomplished final-year technical candidate with genuine academic research and software development work. The audience includes recruiters, hiring managers, AI/ML engineers, software engineering teams, data professionals, and research supervisors.

Prioritize these internship areas:

1. AI Engineering and Applied AI
2. Generative AI, LLM Engineering, and Agentic AI
3. Machine Learning and Deep Learning Engineering
4. Full-Stack Web Development and Software Engineering
5. Data Science
6. Data Analytics and Business Intelligence

The portfolio must support both current internship applications and future professional growth. Do not position the person as someone merely "on a journey to becoming an AI engineer," as a generic aspiring student, or as an established senior professional. Use an evidence-led position: **Computer Science Undergraduate | AI/ML Engineering & Full-Stack Development**.

The homepage should immediately communicate the candidate's name, technical focus, research experience, internship availability, and the next action the recruiter can take. A recruiter should be able to find the CV, best work, publications, and contact information quickly.

## 2. Visual direction — professional, distinctive, not AI-generated looking

Design an original, thoughtfully art-directed contemporary engineering portfolio. The visual language should balance editorial restraint with warmth, color, and enough visual richness to feel like a custom-built website rather than a sparse résumé or generic template.

### Design system

- Light theme as the default: a warm, near-white background, white content surfaces, deep navy/charcoal text, restrained cobalt-blue primary accents, teal and muted amber secondary accents. Suggested starting palette: #F7F8FA, #FFFFFF, #17233C, #244B8F, #167D80, #C28B38. Refine the palette for accessible contrast and visual coherence.
- Use color purposefully to distinguish research, AI, software engineering, and data projects through headings, illustrations, subtle backgrounds, and category labels. Do not use rainbow gradients or excessive colors.
- Select a refined sans-serif typeface for the interface (e.g. Inter, Manrope, or a comparable available font); optionally use a complementary editorial serif for a small number of display headings. Provide reliable system-font fallbacks. Use a clear type hierarchy, comfortable reading size, generous but balanced whitespace, and consistent alignment.
- Establish an approximately 1200–1320 px maximum content width with a responsive grid. Use a mixture of editorial two-column layouts, full-width sections, horizontal project features, compact cards, and thoughtfully arranged timelines. Avoid an endless sequence of identical rounded cards.
- Use a restrained border radius, subtle borders, selective shadows, natural visual hierarchy, solid background panels, and occasional colored section surfaces. Keep the presentation clean but not sterile.
- Header: refined wordmark or initials "MSI", clear navigation, and a prominent CV action. Footer: clean, useful links and contact details.
- Use genuine project screenshots, publication figures, or actual portrait assets only when provided. If unavailable, use a well-designed initials placeholder for the portrait and original, clearly labeled illustrative project previews (e.g. a dashboard interface, procedural game scene preview, diagram, or document cover). Do not create a synthetic likeness or pretend any mockup is a genuine screenshot.
- Prefer clean line icons from one consistent library and original visual compositions. Do not rely on decorative icons next to every heading.
- Provide a coherent dark theme only if it can be implemented with equal care; include a working theme switcher and remember the user's choice locally. The light theme must look complete on its own.
- Limit animation to purposeful 150–250 ms transitions, subtle hover/focus states, and modest entrances where appropriate; honor reduced-motion preferences. Do not use looping particles, excessive parallax, bouncing elements, typing-effect headlines, glowing cyberpunk backgrounds, neon gradients, glassmorphism everywhere, or distracting hero animations.
- Avoid visual clichés associated with autogenerated websites: giant gradient text, generic robot imagery, excessive rounded pill labels, fake activity counters, decorative numbering, filler taglines, every-section bento grids, gigantic empty hero areas, and vague marketing copy.
- Use meaningful content rather than placeholder marketing phrases. Give the design a professional editorial finish appropriate for a research-informed engineering candidate.

## 3. Technology and architecture

Build with **React + TypeScript**, preferably a Vite-compatible project, and use the workspace's existing React scaffold if available. Use React with JavaScript only if TypeScript is unavailable. Do not substitute a static HTML mockup.

- Use reusable components and a coherent CSS design system; Tailwind CSS or well-organized ordinary CSS/CSS modules are acceptable. Use CSS variables for typography, spacing, colors, themes, and component states.
- Use React Router or a preview-compatible hash-based navigation approach so detail pages and navigation work without production server rewrites.
- Use Lucide or an equivalent consistent icon library if available. Prefer existing dependencies and avoid unnecessary packages.
- Use local structured data for profile, projects, publications, experiences, awards, skills, and social links; separate data from UI. Suggested files: `src/data/profile.ts`, `projects.ts`, `research.ts`, `experience.ts`, and `skills.ts`.
- Implement a reusable layout, navigation, section headers, project cards, research entries, filters, detail views, timeline, contact form, buttons, and footer.
- Everything must work without backend services, authentication, API keys, private credentials, payment, or database setup. Use local component state for interactions and localStorage only where useful, such as theme preference. Never embed API secrets.
- No external deployment is necessary now. Prioritize the in-workspace interactive preview.

## 4. Real profile content to use

Use the following supplied content as the baseline. Do not fabricate claims.

**Name:** Mohammad Saiful Islam  
**Preferred short name:** Saiful  
**Location:** Alor Setar, Kedah, Malaysia  
**Education:** Bachelor in Computer Science (Honours), Albukhary International University (AIU), Oct 2024–Sep 2027 (expected), final academic semester (7/7).  
**Academic performance:** CGPA 3.92/4.00 (documented October 2026); semester GPA 4.00/4.00.  
**Availability:** Seeking a six-month internship from March 2027, preferably Kuala Lumpur, Penang, or Selangor.  
**Scholarship:** Albukhary Foundation Scholarship; awarded October 2023.  
**GitHub:** https://github.com/saif2bd  
**LinkedIn:** https://www.linkedin.com/in/mohammad-saiful-islam-msi/  
**Professional contact email:** saiful.238161@gmail.com  
**Languages:** Bangla (native), English (IELTS Academic 6.0, Sep 2024), Malay (basic).

Suggested short bio (adapt naturally, without inflated language):

"I am a final-year Computer Science undergraduate at Albukhary International University, Malaysia, with experience in applied machine learning research, data analysis, and software development. My work spans explainable AI, medical deep learning, interactive data visualization, and web-based applications. I am seeking a six-month internship beginning March 2027 in AI engineering, machine learning, generative AI, software engineering, or data science."

Important factual distinction: **AI/ML Engineering, Generative AI, and Full-Stack Development are professional focus areas and target roles**, not claimed employment titles.

Do not display phone number, student ID, residential address, private documents, or unnecessary personal information. A public CV should be reviewed by the owner before upload.

## 5. Complete information architecture

Create a hybrid multi-page experience with a meaningful homepage and dedicated detail pages. Implement all routes/views now, not empty links or future placeholders.

| Page / route | Purpose |
|---|---|
| Home | Professional introduction, strongest work, research highlights, core capabilities, experience and contact entry points |
| Projects | Searchable and filterable gallery of documented, ongoing, planned, and demo projects |
| Project detail | In-depth case study for each featured project |
| Research | Publications, conference research, ongoing research, research interests |
| Research detail | Paper summary, methodology, contribution, findings/limitations, DOI and related work |
| About | Professional biography, education, technical skills, experience, honors, community involvement, professional development |
| Contact & CV | Internship availability, CV preview/print or download, contact methods and demo inquiry form |

The primary navigation should be Home, Projects, Research, About, Contact, with a clearly visible CV button. Keep it compact and consistent. On mobile, implement a usable menu with proper close behavior. Make navigation and active states functional; scroll to the top on page change where appropriate. Add a useful 404/not-found state for invalid project or research routes.

### Home page

Build a polished homepage in this order:

1. A professional hero with the real name, role positioning, a concise bio, availability from March 2027, genuine social links, primary "Explore my work" action, secondary "View CV" action, and an initials/portrait area. Avoid an unnecessarily tall hero.
2. A concise proof strip using only documented facts: **2 peer-reviewed journal publications**, **5 consecutive Dean's List recognitions**, **2 Teaching Assistant appointments**, **3.92/4.00 documented CGPA**. Do not invent experience years or other statistics.
3. A visually varied featured-work section emphasizing PM2.5 Dashboard, EcoMission, PadiShield AI, AIU Alumni Portal and research-related work. Feature 4–6 entries, not the entire archive. Show clear project status and relevant category.
4. Research spotlight featuring two published journal papers with DOI links, plus the conference award as appropriate.
5. Categorized technical capabilities with concise technology labels and evidence links. Do not use numeric proficiency bars.
6. A compact academic/professional timeline including teaching appointments and education, and an awards highlight.
7. A straightforward contact/availability call to action, followed by the footer.

## 6. Project content inventory

Use these real project records, their known status, and the indicated links. Create polished detail pages with overview, challenge, approach, personal contribution, technology stack, current status, results if established, limitations, screenshots or labeled prototype illustrations, and links. For team work, distinguish my contribution from the team's output. Do not claim work not completed.

### Featured real projects

**P1 — Metropolitan PM2.5 Air Quality and Monitoring Completeness Dashboard (2021–2024)**  
Category: Data Science / Data Analytics / Web Application. Status: Implementation available on GitHub; academic team project, December 2026. Stack: Python, Streamlit, Plotly, Git/GitHub; EPA AirData. The project explores daily PM2.5 concentrations across 92 monitoring sites in 10 US metropolitan areas; the repository documents 129,372 observed site-days and six dashboard pages covering overview, trends and seasonality, distribution/comparison, data quality and missingness, spatial relationships, and methods/evaluation. Emphasize preprocessing, EDA, interactive filters, charts, data provenance, and monitoring completeness. Do not claim personal exposure estimation or causal health findings. Repository: https://github.com/saif2bd/PM-analysis-dashboard. Use the primary repository once; do not present the similar PM2.5_streamlit_dashboard repository as a separate project. Live demo URL: unknown; leave absent or label preview only.

**P2 — EcoMission: 3D Marine Conservation Game**  
Category: Web Development / Educational Technology / 3D Interactive Software. Status: Final-year project in development. Stack: Three.js, TypeScript, Vite, IndexedDB. Six planned marine-conservation levels following a sea turtle's journey; initial beach and nearshore levels implemented, with environmental hazards and educational quizzes. Local browser-based checkpoint/progress saving is part of the project design. Industry stakeholder context: Fuze Ecoteer. Personal contributions center on architecture, system integration, requirements, core gameplay coordination, and progress/persistence; describe as team project and do not claim all six levels, testing, or final deployment are complete. Repository/demo URL: not yet supplied. Use a clearly labeled illustrative game preview until genuine screenshots are supplied.

**P3 — PadiShield AI**  
Category: Applied AI / IoT / Agritech / Entrepreneurship. Status: Hult Prize AIU 2026/2027 team software prototype; proposed hardware and field validation. Role: Co-Founder and Computer Vision & AI Lead (team role). Prototype concept: rice-storage monitoring with temperature, humidity, and acoustic exploration, dashboard and risk scenarios, interactive warehouse. Model evaluation, acoustic research, and data processing are focus areas; vision grading is a later research option. The demonstration uses illustrative readings and proposed sensing; do not claim field-tested hardware, proven detection accuracy, commercial deployment, or achieved food-waste reduction. Associated prototype: https://padishieldai.vercel.app/ (label as project prototype; do not claim the link has been verified in the runtime).

**P4 — AIU Alumni Portal**  
Category: Full-Stack / Web Development / Database Engineering. Status: Academic team project, Oct 2025–Feb 2026. Four-member team. Web interface, alumni information management, requirements analysis, database design, and data modeling. Technologies referenced in repository/academic context: HTML, CSS, JavaScript, SQL/database design. Personal contributions: requirements analysis and database-oriented system design, collaborative development. Repository: https://github.com/saif2bd/Project-based-Learning-Project (mark as team/fork, not solely owned original work).

**P5 — Data Jobs Salary Dashboard (Power BI)**  
Category: Data Analytics / Business Intelligence. Status: Portfolio project, March 2026. Two iterations: comprehensive exploration and focused single-page dashboard. Analyze job salaries, roles, demand, remote work, and geographic patterns; Power Query, data modeling, DAX, interactive filtering, KPIs, drill-through and visual reporting. Repository: https://github.com/saif2bd/Power_BI_Dashboard.

**P6 — Cloud-Based Paddy Irrigation Decision Support Using IoT and AI**  
Category: AI/ML / Cloud / IoT / Research. Status: Research manuscript in development, simulation-only. Pendang, Kedah application context; proposed six-hour water-level forecasting and freshness-aware advisories with calibrated prediction intervals, missingness/measurement age, and policy comparison under transmission disruption. Proposed models include persistence, Random Forest, and support vector regression. The research design is not field-measured effectiveness or completed results. Link to research view; no unpublished paper download unless the owner later supplies and approves it.

### Additional project/archive entries

- Machine Learning experiments / KNN learning repository: https://github.com/saif2bd/Machine-Learning ; label as learning work, not a production ML system.
- AIU Moodle LMS Requirements Engineering: https://github.com/saif2bd/AIU-Moodle-LMS-RE ; academic requirements engineering documentation, scope/contributions to be confirmed.
- Food Ordering System Requirements: https://github.com/saif2bd/FoodOrder-System-Requirements ; requirements documentation, not a completed application.
- Do not feature the empty Advisor Appointment Management System repository as a completed project.

### Planned and demonstrative entries

Add the following planned projects to show what future portfolio expansion will look like. **These are plans, not finished work.** Mark them as "Planned" and omit fabricated metrics and links.

- **Enterprise Knowledge Assistant — RAG and Tool Calling**, target Jan 2027: intended Python, LangChain, LangGraph where appropriate, FAISS, LLM API, FastAPI, document retrieval and grounded answers, evaluation and tool calling.
- **Industrial Visual Defect Detection and Inference API**, target Feb 2027: intended Python, PyTorch, OpenCV, scikit-learn, FastAPI, Docker; planned evaluation and reproducible deployment.

If the design needs extra examples to demonstrate filtering or project details, include at most two optional **clearly labeled Demo Project** records, such as an Agentic Research Assistant and a Retail Analytics Dashboard. These are fictional placeholder examples for prototype testing only, not accomplishments. Label the records consistently on cards, details, and filters. Do not present them as real experience or link to fictitious repositories.

### Projects functionality

Provide category filters (All, AI/Generative AI, ML/Computer Vision, Data Science & Analytics, Web/Software, IoT/Research), a text search, clear/reset filters, empty search state, and a status filter or status labels. Default to actual/ongoing projects first and exclude demo projects from real achievement counts. Every displayed project card must open a functional detail view. Preserve meaningful Back to Projects navigation.

## 7. Research and publications

Build a dedicated, professional research area. Use bibliographic precision, accessible layout, topical labels, plain-language summaries, and DOI buttons. Show the role and actual research contribution rather than inventing individual ownership. Use the exact titles below.

**Published journal article — Diagnostics (MDPI), Aug 2026**

"Toward AI-Assisted Precision Diagnostics in Breast Cancer: Source-Group-Preserving Evaluation of Class-Imbalance Strategies for Ordered ER-IHC Segmentation"

Diagnostics 2026, 16(17), 2752. DOI: https://doi.org/10.3390/diagnostics16172752  
Role: Second author. Co-authors include Md Saiful Arefin, Md Serajun Nabi, Rashadul Islam Sumon, Maria Lapina, Vitalii Lapin, and Mohammed Muthanna. Team study investigated six training strategies for ER-IHC segmentation using ResUNet-DS, 220 image–mask patches and 44 source groups, nested source-group-preserving evaluation and ensembles. The unweighted baseline achieved a mean foreground Dice of 0.7479; primary paired differences were not statistically significant. Contributions include experiments and analyses with the team, figures/tables, manuscript drafting and submission/revision coordination. Do not describe numerical results as clinical diagnostic performance. CV identifies the journal as Q1 (2025 JCR); show ranking only with the year and as documented, not a new unverified rank.

**Published journal article — Life (MDPI), Jul 2026**

"Explainable Multi-Modal Deep Learning for Recording-Level Classification of Respiratory Audio Signals Under Internal and Domain-Shift Evaluation"

Life 2026, 16(7), 1108. DOI: https://doi.org/10.3390/life16071108  
Role: Fourth author. Team research on five-class respiratory audio classification combining a CNN–BiLSTM–attention branch and handcrafted acoustic features, with domain-shift evaluation and explainability methods including Grad-CAM, Integrated Gradients, and SHAP. Contribution: investigation and writing the original manuscript draft. Do not invent accuracy or individual model-development ownership.

**Conference research and award — ISBCE 2026**

"Responsible AI for Inclusive Social Finance: A Context-Aware, Leakage-Safe Framework for Predicting Funding Difficulty and Supporting Human Decisions in Microfinance Crowdfunding"

Co-authored research presented on 13 October 2026 at the International Social Business Conference & Exhibition, AIU, Malaysia; Second Prize — Best Paper & Presenter Award (Academic Category), announced 15 October 2026. Supervisor/co-author: Dr. Nor Haniza Mohd Khir. Do not claim journal publication, additional evaluation results, or a DOI not supplied.

**Ongoing research:** Cloud-Based Paddy Irrigation Decision Support (P6). Show as manuscript in preparation and separate it from published research. Other unpublished research ideas may be included only under a clearly marked planned/demo area, without invented publication status or results.

Research interests: deep learning, medical AI, explainable AI, multimodal learning, large language models, trustworthy AI, uncertainty and calibration, domain-shift robustness. Each publication/detail view should have a proper citation, date, status, author role, contributions, summaries, optional clearly labeled conceptual figure, and primary source link. Give a functional "Copy DOI" or "Copy citation" action where relevant. Do not invent Google Scholar/ORCID profiles.

## 8. Skills, experience, education, awards

### Skills

Create a categorized capabilities section and a fuller About view. Use concise groupings and restrained technology badges. Distinguish documented use, research exposure, self-reported familiarity, and planned learning. Do not invent percentages, years of proficiency, or endorsements.

- Languages and development tools: Python, SQL, TypeScript, HTML, CSS, JavaScript, Git, GitHub, Jupyter Notebook, VS Code.
- Web, interactive applications, and data engineering: Streamlit, Plotly, Three.js, Vite, IndexedDB, MySQL, database modeling and requirements engineering.
- Analytics: data preprocessing, exploratory data analysis, data visualization, Microsoft Power BI, DAX, Power Query; list Tableau under learning/coursework if included.
- AI/ML research exposure: deep learning, CNNs, segmentation, multimodal classification, cross-validation, class imbalance, domain-shift evaluation, calibration and uncertainty; SHAP, Grad-CAM, Integrated Gradients.
- Generative AI and LLMs: LangChain and LangGraph (self-reported familiarity); retrieval-augmented generation, prompt engineering, embeddings, tool calling, agentic workflows as interests/development areas.
- Potential planned stack (verify proficiency before release): NumPy, pandas, scikit-learn, PyTorch, TensorFlow, OpenCV, FastAPI, vector databases, Docker, AWS. Group as planned/learning or a clearly identified demo skill group, not verified professional mastery.

### Teaching experience

- Teaching Assistant — Database Management Systems (CCC2133), School of Computing and Informatics, AIU; Oct 2026–Present (appointment through 5 Feb 2027). Supervisor: Assoc. Prof. Radi Mohammed Abdallatif Abdallatif. Support two lab sections, SQL/MySQL exercises, software installation and troubleshooting, laboratory resources and academic documentation under faculty supervision; six hours weekly.
- Teaching Assistant — Cyber Ethics (CCC1313), AIU; Aug–Sep 2026. Supervisor: Dr. Qudratullah Omerkhel. Supported tutorial activities, course tasks, technical assistance and student progress under lecturer supervision.

### Education and academic recognition

- Albukhary International University, Bachelor in Computer Science (Honours), Oct 2024–Sep 2027 expected.
- Relevant coursework: Cloud Computing, Information Visualization, IoT, Database Management Systems, Cryptography Essential, Vulnerability Assessment and Penetration Testing; Project 1 grade A+.
- Albukhary Foundation Scholarship, Oct 2023.
- Dean's List, five consecutive semesters, recognized by School of Computing and Informatics, Aug 2026.
- Second Prize — Best Paper & Presenter Award (Academic Category), ISBCE 2026, Oct 2026.
- Professional development in progress: Phitron AI/ML/LLM training; IBM Data Science Professional Certificate (Coursera). No claim of certificate completion. Use generic course illustrations or labeled certificate placeholders only if required by the design.

### Community engagement

Show a compact timeline or well-designed list rather than cluttering the hero:

- Flood-aid relief volunteer, Malaysian Red Crescent Society, Kedah — 23 Oct 2025.
- Event volunteer, 22nd International Mathematics and Science Olympiad, AIU — 5–9 Oct 2025.
- Facilitator, STEM National Level Carnival 2024, Ministry of Education Malaysia / AIU — 25–28 Oct 2024.
- Facilitator, Matriculation English Immersion Program, AIU Language Centre / Kolej Matrikulasi Perlis — 23–25 Aug 2024.

## 9. Contact, CV, and functional prototype

Include useful calls to action throughout, especially a persistent CV action in the main header and a recruiter-focused contact page.

- Present internship availability, broad location preferences, email, GitHub, and LinkedIn using the supplied links. Do not invent other social profiles.
- If an actual CV PDF is provided to the workspace, use it for the View/Download CV action after ensuring it is the intended public version. Otherwise create a professional in-app CV view from the real profile data with a print stylesheet and a working "Print / Save as PDF" action. Do not pretend a fabricated downloadable PDF is the official CV.
- Create a compact contact form (name, email, optional subject, message). Implement input validation, accessible errors, and a local demonstration of confirmation states. Clearly indicate that the form is a prototype and no message is sent. Include a real email link as the usable contact alternative.
- All present buttons must do something appropriate: navigate, filter, copy, print, toggle a theme, expand details, or open a genuine specified external link. Unknown links must be omitted or clearly shown as unavailable, never fake links or disabled primary CTA buttons.

## 10. Quality requirements and acceptance tests

- Responsive on mobile, tablet, laptop, and wide desktop. Check at approximately 360, 768, 1024, and 1440 px. Cards must reflow without horizontal overflow; mobile text and controls must remain readable.
- Consistent header/footer, content alignment, typography, spacing, focus states, button hierarchy, and status labels across all pages.
- Semantic landmarks, logical headings, keyboard navigation, descriptive links, alt text for meaningful imagery, visible focus, accessible color contrast, touch-friendly controls, and reduced-motion support.
- Use sensible page titles and metadata. Keep the site lightweight, avoid heavy video or animation dependencies, and lazy-load larger images where appropriate.
- Every route and detail view works; project search/filters and reset work; external links are genuine supplied links; invalid routes show a recoverable not-found screen; theme preference works if included; contact validation and demo success/error states work; CV view and print work.
- Build should run without errors, unresolved imports, missing assets, console-breaking exceptions, or obviously incomplete screens. Validate all major views and interactions in the preview. Fix issues before completing the task.
- Maintain clear content status fields: `published`, `documented`, `ongoing`, `planned`, `demo`. Demo and planned content must never count as completed work, published research, credentials or measured outcomes.
- Do not invent professional titles, employers, employment dates, publication titles, authors, DOIs, certificates, awards, project results, or testimonials. The only fictional content permitted is visibly labeled demo project/skill/visual content for prototype testing.

## 11. Execution and delivery

Start implementation immediately. Create the complete React frontend, data, reusable components, responsive styles, pages, interactions, and placeholder assets. Use the available development tools to run the app (e.g. the existing preview workflow or development server) and resolve build/runtime issues.

**At the end, show me the actual interactive website in the GLM/Z.ai preview or its available frontend artifact canvas, not just source code or screenshots.** I should be able to navigate between pages, open the project and publication details, filter projects, inspect the About page, view my CV, and test the contact form. If the environment lacks native preview support, provide the runnable React project and the exact preview/run instructions rather than claiming a live preview exists.

Do not deploy publicly, make purchases, send messages, or implement a production backend. This phase is frontend prototyping. Build the complete experience with the visual quality of a professional custom portfolio, using authentic content and clearly labeled demo material, so I can evaluate the design and functionality before replacing placeholders with my final assets and deploying it.
