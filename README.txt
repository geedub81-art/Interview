MY LIFE STORY - setup (about 10 minutes)

WHAT YOU GET 
A website your mum opens on her phone. It speaks questions aloud, listens, writes down her stories, and saves them on her phone.

STEP 1 - Put it online (free)
1. Make a free account at github.com, create a new repository, and upload everything in this folder (keep the "netlify" folder structure).
2. Make a free account at netlify.com > Add new site > Import from Git > pick that repository > Deploy.
3. Netlify gives you a web address (like something.netlify.app). That is the link for your mum.

STEP 2 - Turn on Claude's questions and summaries (optional but recommended)
Without this, the app still works using 40 built-in questions, but "Look back" summaries and the warm follow-up questions need Claude.
1. Get an API key at console.anthropic.com (add a few dollars of credit and set a low monthly spend limit).
2. In Netlify: Site configuration > Environment variables > add ANTHROPIC_API_KEY with your key, then redeploy.
Keep the web address private: anyone who has it could use your key.

STEP 3 - Install on her phone
Open the link in Chrome (Android) or Safari (iPhone). Allow the microphone when asked.
Chrome: menu > Add to Home screen. Safari: Share > Add to Home Screen.
Use the same browser each time - her stories are stored on her phone.

BACKUP
"Send all my stories to family" (in My stories) sends everything as text. Do it now and then.
