# Modern Survey Form

A beautiful, responsive survey creation and management system built with React and Tailwind CSS.

## Features

- 🎨 **Multiple Themes**: Dark, Light, Ocean, Forest
- 📝 **Question Types**: Single choice, Multiple choice, Text, Yes/No, Rating, Time
- 📊 **Analytics**: Visual charts and response analysis
- 💾 **Local Storage**: Persistent data storage
- 📱 **Responsive Design**: Works on all devices
- ✨ **Modern UI**: Gradient backgrounds, smooth animations

## Tech Stack

- React 19
- Tailwind CSS
- Recharts (for analytics)
- React Router
- Vite

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/modern-survey-form.git
cd modern-survey-form
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

1. **Create Survey**: Add questions with different types
2. **Preview**: See how your survey looks
3. **Launch**: Share the survey link
4. **Analytics**: View responses with charts

## Project Structure

```
src/
├── Pages/
│   ├── AdminPanel.jsx      # Main dashboard
│   ├── CreateSurvey.jsx    # Survey creation
│   ├── AnswerSurvey.jsx    # Survey taking
│   ├── ViewQuestions.jsx   # Question management
│   └── SurveyAnalytics.jsx # Response analytics
├── App.jsx                 # Main app component
└── main.jsx               # Entry point
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License