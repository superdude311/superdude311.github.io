# Resume viewer fix

The old generated resume page used an iframe without explicit sizing, so browsers rendered it at the default iframe size. The fallback text also showed even when the PDF loaded because it was not hidden by default.

This version fixes that by:

- giving the PDF iframe `class="resume-frame"` with a real viewport-height size;
- hiding the fallback with the `hidden` attribute unless the iframe does not fire `load`;
- making the print button open the PDF in a new tab, because scripted printing from embedded PDF viewers is unreliable in Firefox/Safari/Chrome.

If the PDF filename changes, update every `files/resume10.25.pdf` reference in `resume.html`.
