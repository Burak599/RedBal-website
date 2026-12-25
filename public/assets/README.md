# RedBal — Asset Drop Guide

Place team files in this folder so the site can pick them up without changing code.

```text
public/assets/
├── brand/       logo.svg / logo.png, square icon source (replace src/app/icon.svg)
├── team/        member photos, team photos (e.g. member-01.jpg, team.jpg)
├── car/         car renders, CAD screenshots, CFD images, workshop photos
├── sponsors/    sponsor logos (svg/png) and the sponsorship pack (PDF or text)
└── og/          optional custom Open Graph image (1200×630)
```

## Tips

- **Logo:** SVG preferred. Also send a square PNG/SVG for the favicon. Once the logo is here, set `siteConfig.logo` in `src/data/site.ts` (path, width, height, alt) and tell the agent to swap the palette to the logo colors.
- **Images:** send the highest-resolution original you have; the site resizes and optimises them with `next/image`. Only upload photos you have permission to publish (especially photos of team members).
- **File names:** lowercase, hyphen-separated, no spaces or Turkish characters (e.g. `car-render-01.jpg`, `sponsor-name.svg`).
- **Sponsorship pack:** put the PDF here and/or paste the package text to the agent — the Sponsors page will be filled from it.
