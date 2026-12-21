# ADA contact center demo: web chat page

Static demo page that mimics the look and feel of a public non-profit health website (fictional demo, not the real site). It hosts the ElevenLabs chat widget for the ADA contact center demo.

## How the chat works
1. `app.js` asks Salesforce Messaging (Messaging for In-App and Web, Custom Client deployment `ADA_Web_Chat_Client`) for a guest token. This is the only Salesforce call the page makes.
2. The token and a new conversation id are passed to the ElevenLabs widget as dynamic variables `sf_auth` and `sf_conv_id`.
3. The ElevenLabs agent answers from the knowledge document. If the visitor asks for a person during team hours, the agent opens a Salesforce Messaging session with direct tools and relays messages both ways. The Omni-Channel flow `ADA_Chat_Skills_Routing` routes the session by skill. After hours the agent creates a Case instead.
4. The same agent also answers phone calls (Amazon Connect transfer); that path does not use this page.

## Files
- `index.html`: page markup and the `<elevenlabs-convai>` widget (text-only).
- `styles.css`: layout and theme (Inter font, red and teal accents).
- `app.js`: Salesforce guest token and widget bootstrap.
- `vercel.json`: no-index headers.

## Deploy
Vercel project `tf-contact-center-demo` (separate from other Truffle sites): `npx vercel deploy --prod` from this folder.

## Notes
- Fictional data only. Do not enter real personal or health information.
- No secrets are stored here. The guest token is short-lived and issued by Salesforce at page load.
- Change agent id, Salesforce host or deployment name in `index.html` and `app.js` when moving to another org.
