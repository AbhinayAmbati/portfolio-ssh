# 🚀 Abhinay CLI - Interactive Developer Portfolio

A fully interactive, terminal-style portfolio that lets visitors "run" your portfolio like a real command-line interface. Instead of traditional scrolling, users execute commands to explore projects, skills, and experience.

## ✨ Features

### 🎯 Core Functionality
- **Boot-Up Animation**: Authentic terminal initialization sequence
- **Interactive Command System**: Execute commands to navigate the portfolio
- **Real-time API Integration**: Fetches live data from backend APIs
- **Command History**: Use arrow keys to navigate previous commands
- **Auto-complete Ready**: Tab completion foundation in place
- **Clear & Exit**: Full terminal control with clear screen and exit commands

### 🛠️ Available Commands

#### Essential Commands
- `help` - Display all available commands
- `whoami` - Show information about Abhinay
- `clear` - Clear the terminal screen
- `exit` - Exit the terminal (with animation)

#### Portfolio Commands
- `npm get projects` - List all projects
- `npm view project <name>` - View specific project details
- `npm get skills` - Display skills grouped by category
- `certifications` - Show all certifications

#### Git-Style Commands
- `git log --me` - Display timeline and experience
- `git clone abhinay` - Show GitHub contribution stats

#### System Commands
- `deploy resume.pdf` - Download resume
- `system contact --open` - Display contact information

#### 🎨 Easter Eggs
- `sudo hire_abhinay` - Unlock special hiring mode
- `ls hidden/` - Discover secret projects
- `code open <project>` - Simulated IDE integration

### 🎨 Design Features
- **Hacker-Minimal Aesthetic**: Dark terminal with neon green text
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Smooth Animations**: Fade-in effects and typing animations
- **Custom Scrollbar**: Terminal-styled scrollbar
- **Blinking Cursor**: Authentic terminal cursor animation
- **macOS-Style Window**: Terminal header with traffic light buttons

## 🏗️ Tech Stack

- **Framework**: Next.js 16 (React 19)
- **Language**: TypeScript
- **Styling**: Custom CSS (Terminal-themed)
- **API Integration**: Fetch API with error handling
- **Font**: Courier New / Consolas (Monospace)

## 📁 Project Structure

```
frontend/
├── app/
│   ├── globals.css          # Terminal styling
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   └── Terminal.tsx         # Core terminal component
├── lib/
│   ├── api.ts              # API utility functions
│   └── commands.ts         # Command handlers
├── types/
│   └── index.ts            # TypeScript interfaces
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 🔌 API Integration

The portfolio fetches data from these endpoints:

- **Projects**: `https://abhinayambatiservice.onrender.com/api/projects`
- **Skills**: `https://abhinayambatiservice.onrender.com/api/skills`
- **Certifications**: `https://abhinayambatiservice.onrender.com/api/certifications`

### Expected API Response Formats

#### Projects
```json
[
  {
    "id": "1",
    "name": "Project Name",
    "description": "Project description",
    "technologies": ["React", "Node.js"],
    "githubUrl": "https://github.com/...",
    "liveUrl": "https://...",
    "stars": 100
  }
]
```

#### Skills
```json
[
  {
    "id": "1",
    "name": "JavaScript",
    "category": "Programming Languages",
    "proficiency": "Expert"
  }
]
```

#### Certifications
```json
[
  {
    "id": "1",
    "name": "Certification Name",
    "issuer": "Issuer Name",
    "date": "2024",
    "credentialUrl": "https://..."
  }
]
```

## 🎮 Usage Guide

### Basic Navigation
1. Type `help` to see all available commands
2. Use `arrow up/down` to navigate command history
3. Press `Ctrl+L` to clear the screen
4. Type commands exactly as shown (case-sensitive)

### Exploring Projects
```bash
# List all projects
npm get projects

# View specific project
npm view project <project-name>

# Example:
npm view project yatra-elevators
```

### Viewing Skills
```bash
npm get skills
```

### Accessing Contact Info
```bash
system contact --open
```

## 🎨 Customization

### Changing Colors
Edit `frontend/app/globals.css`:

```css
:root {
  --terminal-bg: #0a0a0a;      /* Background */
  --terminal-fg: #00ff41;      /* Text color */
  --terminal-prompt: #00d4ff;  /* Prompt color */
  --terminal-error: #ff4444;   /* Error color */
  --terminal-system: #ffaa00;  /* System messages */
}
```

### Adding New Commands
1. Open `frontend/lib/commands.ts`
2. Add your command to the `commands` object:

```typescript
'your-command': (): CommandResult => ({
  output: [
    '',
    'Your command output here',
    '',
  ],
}),
```

3. Update the help command to include your new command

### Modifying Personal Information
Edit the `whoami` command in `frontend/lib/commands.ts` to update your personal info.

## 🌟 Future Enhancements

Potential features to add:
- [ ] AI Chat Integration (OpenAI API)
- [ ] Keyboard sound effects
- [ ] Tab completion for commands
- [ ] Theme switcher (green/blue/amber)
- [ ] Command aliases
- [ ] Session persistence
- [ ] Download resume functionality
- [ ] Analytics tracking
- [ ] PWA support
- [ ] Offline mode

## 📱 Mobile Support

The terminal is fully responsive:
- Touch-friendly input
- Optimized font sizes
- Full-screen mode on mobile
- Virtual keyboard support

## 🐛 Known Issues

- API calls may be slow on first load (render.com cold start)
- Command history persists only during session
- No autocomplete yet (foundation is in place)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

- **GitHub**: [github.com/abhinayambati](https://github.com/abhinayambati)
- **LinkedIn**: [linkedin.com/in/abhinayambati](https://linkedin.com/in/abhinayambati)

---

**Made with ❤️ and lots of ☕ by Abhinay Ambati**

*"Code is poetry, bugs are just plot twists."*
