# Media Lab · Creator Toolkit

A student team can plan an interview, design a screening poster and prepare a short reel with one offline HTML file. Built for campus media projects in Casablanca, Morocco. The interface and learning materials are available in English, French and Arabic, with right-to-left layouts for Arabic.

**Français** · Téléchargez le projet, ouvrez `index.html` et sélectionnez Français. Vous pouvez modifier l’affiche, préparer un tournage et exporter vos créations sans compte.

**العربية** · حمّل المشروع وافتح ملف `index.html` واختر العربية. يمكنك التخطيط للتصوير وتصميم ملصق وحفظ أعمالك دون إنشاء حساب.

## Quick start

1. Download and extract the source ZIP or clone the repository.
2. Open `index.html` in a modern browser with JavaScript enabled. No package installation or API keys are needed.
3. Choose a language in the header. Use **/** to focus search and **Escape** to close a resource.

To work from a local HTTP origin, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and visit [localhost](http://127.0.0.1:8000/).

## What's inside

| Resource | Use it for |
| --- | --- |
| Film a student interview | A printable six-step checklist covering consent, framing, follow-up questions and cutaways |
| Film night poster | Customize four fields and download a 1080 × 1350 PNG |
| Shot list builder | Add and edit shots, mark finished takes and export a UTF-8 CSV |
| Record cleaner audio | A printable checklist for mic placement, levels and room tone |
| 30-second storyboard | Adapt five timed scenes and export the plan as text |
| Color contrast checker | Compare two solid sRGB colors and check WCAG AA text contrast |

## Sample workshop

Have one student interview a partner about their first week on campus. Ask for recording permission and agree on who will see the result. Use the shot list to plan one answer and two cutaways. Record a test sentence, listen back, then film. Replace the storyboard examples with your own five scenes. Finish by checking the text contrast of the title card.

## Data and limitations

All illustrations, scripts and styles are included in the HTML. The app makes no network requests. It uses browser storage for bookmarks, checklist progress, colors and drafts. These do not sync across devices. Local file storage varies by browser. Clearing site data removes saved work. Export drafts before leaving a shared computer.

The contrast checker evaluates a single pair of opaque colors. It cannot assess text over video, gradients or photographs.

## Development

The project uses standard browser APIs, SVG and Canvas. Run `node --test check.mjs` with Node.js 18 or newer for optional offline checks. See [CONTRIBUTING.md](CONTRIBUTING.md) for the browser test plan and ways to contribute.

## License

The source, original illustrations and guides are available under the [MIT license](LICENSE).
