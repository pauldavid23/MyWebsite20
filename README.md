# Paul Gelario — DevOps Portfolio

Personal website for Paul Gelario, Senior DevOps Engineer. Built with Next.js 16, React 19 and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Editing content

All text (profile, experience, projects, skills, certifications, education) lives in `lib/data.ts`.
Images, the resume, certificates and logos live in `public/`.

## Deploy to Azure

Live at https://pauldavidgelario.com on Azure Container Apps (Southeast Asia).

| Resource | Name |
|---|---|
| Resource group | `rg-mywebsite` |
| Container registry | `pauldavidgelario` |
| Container Apps environment | `cae-mywebsite` |
| Container app | `mywebsite` |

To release a new version (bump the tag each time):

```bash
az acr build -r pauldavidgelario -t mywebsite:v3 -t mywebsite:latest --platform linux/amd64 --no-logs .
az containerapp update -n mywebsite -g rg-mywebsite --image pauldavidgelario.azurecr.io/mywebsite:v3
```

The OpenRouter key is stored as the Container App secret `openrouter-key`.
