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

## SOC lab project page (`src/data/socLab.ts`)
- Screenshots for each investigation: save them in `public/projects/snort-wazuh-lab/` and set `evidence`. Blur IP addresses, usernames and hostnames you do not want public.
- `observations` for each investigation, in your own words.
- A `url` for each entry in `documentation` once it exists.
- Check the methodology steps and role description match what you did.

## 2. Resume
`public/resume.pdf` is the SOC Analyst version of your resume. It includes your phone number, so replace it if you do not want that public. To offer a different version, replace the file.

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
