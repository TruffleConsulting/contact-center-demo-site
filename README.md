# Contact center demo: web chat page

Static demo page that mimics the look and feel of a public non-profit health website (fictional demo mock, not the real site). It hosts an ElevenLabs chat widget that can hand a visitor to a live agent through Salesforce Messaging.

## How the chat works
1. `app.js` asks Salesforce Messaging (Messaging for In-App and Web, Custom Client deployment) for a short-lived guest token. This is the only Salesforce call the page makes.
2. The token and a new conversation id are passed to the ElevenLabs widget as dynamic variables `sf_auth` and `sf_conv_id`.
3. The AI agent answers from its knowledge document. If the visitor asks for a person during team hours, the agent opens a Salesforce Messaging session with direct tools and relays messages both ways. After hours it creates a Case instead.

## Files
- `index.html`: page markup and the `<elevenlabs-convai>` widget (text-only).
- `styles.css`: layout and theme.
- `app.js`: Salesforce guest token and widget bootstrap.

## Hosting
GitHub Pages from the `main` branch (root). Change agent id, Salesforce host or deployment name in `index.html` and `app.js` when moving to another org.

## Notes
- Fictional data only. Do not enter real personal or health information.
- No secrets are stored here. The guest token is short-lived and issued by Salesforce at page load.