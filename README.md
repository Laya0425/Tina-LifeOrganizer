# Tina-LifeOrganizer

Tina-LifeOrganizer is a variation of the CPD AI Persona project. Tina is a cheerful life organization assistant who helps users manage tasks, plan time, and request a playful daily fortune for entertainment and self-reflection.

## Special functions

- Task management: identify tasks, deadlines, priorities, effort, and completion status.
- Time planning: turn tasks and available hours into a realistic schedule with breaks.
- Session memory: remember tasks, preferences, and planning constraints within one conversation.
- Daily Fortune: provide a short entertainment-only fortune or reflection when requested.
- Quick actions in the interface for planning a day, adding a task, and requesting a daily fortune.

## AI-assisted implementation plan

1. Copy the working Ella session-memory project into a separate variation project.
2. Change the persona identity and instructions from fashion designer to life organization assistant.
3. Define Tina's task-management, time-planning, and Daily Fortune behavior.
4. Add quick-action buttons so users can discover Tina's special functions.
5. Keep conversation memory isolated by `conversationId` and verify that earlier tasks remain available.
6. Test the persona configuration, memory logic, browser interface, and manual task-planning conversations.
7. Commit and push the completed variation to its own GitHub repository.

## Verification checklist

- Tina profile loads in the browser.
- `npm run test:memory` passes.
- Tina can add a task with a deadline and priority.
- Tina can create a schedule from available hours.
- Tina labels Daily Fortune as entertainment and self-reflection, not guaranteed prediction.
- `.env` remains ignored and no API key is committed.

## Requirements

- Node.js 22 or later
- npm
- An OpenAI API key with access to the configured model

## Setup

```bash
git clone https://github.com/Laya0425/Tina-LifeOrganizer.git
cd Tina-LifeOrganizer
npm install
```

Create a local `.env` file from `.env.example`:

```dotenv
OPENAI_API_KEY=your_actual_openai_api_key
OPENAI_MODEL=gpt-6-luna
```

Never commit `.env` or expose the API key in source code. `.env` is excluded by `.gitignore`.

## Run

```bash
npm start
```

Open <http://localhost:3000> and chat with Tina. If another local app is already using port 3000, use `PORT=3001 npm start` and open <http://localhost:3001>. On Windows PowerShell, use `npm.cmd start` if script execution policy blocks `npm start`.

## Test

```bash
npm run test:memory
```

Manual examples:

```text
Add a high-priority task to finish my design project by Friday.
I am free tomorrow from 9 AM to 5 PM. Plan my day.
Give me a playful daily fortune for entertainment and self-reflection.
```

## Project structure

```text
public/
  index.html             Tina browser interface
  style.css              Visual design and quick actions
  app.js                 Chat interaction and conversation ID
  assets/tina.png        Tina's avatar
src/
  index.js               Express server and API endpoints
  agent.js               Tina Agent configuration
  memory.js              In-memory conversation store
  personas/001.json      Tina's profile and behavior guidance
scripts/
  test-memory.js         Session memory test
  test-openai.js         API connectivity test
  prompt-openai.js       Direct Responses API demo
  prompt-agent.js        Minimal Agent demo
.env.example             Safe environment variable template
package.json             Dependencies and npm scripts
package-lock.json        Dependency lockfile
```

## Security

Keep API keys and personal conversation data private. Review `git status` before every push and confirm that `.env` is not included.
