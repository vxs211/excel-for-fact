<<<<<<< HEAD
# excel-for-fact
=======
# Excel Dashboard Live

A React + Vite web app that displays live data from an Excel file stored on SharePoint/OneDrive, using Microsoft Graph API and Azure AD authentication.

## Features
- Microsoft login (Azure AD OAuth 2.0)
- Live sync with Excel file (auto-refresh)
- Sidebar for sheet navigation
- Table view for each sheet (with scroll, sticky headers, etc.)
- Mobile responsive UI

## Setup
1. Clone/download this repo.
2. Install dependencies:
   ```sh
   npm install
   ```
3. Configure your Azure AD credentials in a `.env` file (see below).
4. Start the dev server:
   ```sh
   npm run dev
   ```

## Environment Variables
```
# Add your environment variables here. Do NOT commit secrets to version control!
VITE_MICROSOFT_CLIENT_ID=your-client-id
VITE_MICROSOFT_TENANT_ID=your-tenant-id
VITE_MICROSOFT_CLIENT_SECRET=your-client-secret
VITE_EXCEL_FILE_ID=your-excel-file-id
```

## Tech Stack
- React + Vite
- Tailwind CSS
- MSAL.js (Microsoft Authentication Library)
- Microsoft Graph API

## License
MIT
>>>>>>> 2ae1757 (Initial commit)
