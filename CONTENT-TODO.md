# Content still needed

## 1. Security case studies (most important)
Add to `src/data/cybersecurity.ts`, inside `cyberCaseStudies`. Only record work you actually did.

Good candidates: a PortSwigger lab, a Wireshark pcap analysis, a Wazuh alert investigation.

```ts
{
  title: '',
  objective: '',
  scope: '',          // which lab or room, and why you were authorized
  tools: [],
  methodology: [],    // your steps, in order
  evidence: '',       // what your screenshots show
  findings: '',
  severity: 'medium', // low | medium | high | critical | info
  remediation: '',
  lessons: '',
  reportUrl: '',      // optional link to a full write-up
  status: 'completed',
},
```

## 2. Resume
Put the file at `public/resume.pdf`, then set `resumeUrl = '/resume.pdf'` in `src/data/profile.ts`.

## 3. Project links and challenges
In `src/data/projects.ts`, add `liveUrl` / `githubUrl` and replace each `TODO` challenge.

## 4. Videos
In `src/data/techbyjk.ts`, add a `url` to each published item.

## 5. Check these facts
- Go is marked "foundational" in `src/data/skills.ts`, but the School Management System lists a Go backend.
- Add start and end dates to `src/data/experience.ts`.

## 6. Before deploying
- Set `NEXT_PUBLIC_SITE_URL` (not needed on Vercel).
- `public/projects/kodingcaravanweb.png` shows a town and PIN code on a phone screen. Blur it if that is yours.
