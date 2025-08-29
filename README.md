# Event Finder App

A modern React-based event discovery application that allows users to find and create local events.

## Features

### For Event Finders
- 🔍 **Search Events**: Search for events by name, venue, or city
- 📍 **Interactive Map**: View event locations on an interactive map
- 🎯 **Smart Filters**: Filter by date range, category, price, and sort options
- 💾 **Save Events**: Save favorite events for later
- 🗺️ **Get Directions**: Get directions to event locations
- 📱 **Responsive Design**: Works on desktop and mobile devices

### For Event Creators
- ✨ **Create Events**: Easy event creation with all necessary details
- 📊 **Dashboard**: Manage created events from a centralized dashboard
- 📝 **Event Management**: Edit and update event information

### Authentication System
- 🔐 **Secure Login/Signup**: Role-based authentication system
- 👥 **Two User Types**: Event Finders and Event Creators
- 🛡️ **Protected Routes**: Role-based access control

## Technology Stack

- **Frontend**: React 19+ with Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: CSS3 with dark theme
- **Authentication**: Context API with localStorage

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ballerina-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### For Event Finders
1. Sign up or login with role "Event Finder"
2. Use the search bar to find events
3. Apply filters to narrow down results
4. View events on the map or in the list
5. Save interesting events and get directions

### For Event Creators
1. Sign up or login with role "Event Creator"
2. Navigate to the create event page
3. Fill in event details (name, date, location, etc.)
4. Manage your events from the dashboard

## Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── EventFinder/
│   │   ├── Dashboard.jsx
│   │   └── DashboardNew.jsx
│   ├── EventCreator/
│   │   ├── Dashboard.jsx
│   │   └── CreateEvent.jsx
│   └── ProtectedRoute.jsx
├── contexts/
│   └── AuthContext.jsx
├── App.jsx
├── main.jsx
└── App.css
```

## Features in Detail

### Dark Theme UI
- Modern dark theme matching the design requirements
- Consistent color scheme throughout the application
- Smooth transitions and hover effects

### Interactive Map
- Visual representation of event locations
- Click-to-search functionality
- Location pins for easy identification

### Advanced Filtering
- Date range selection
- Category-based filtering
- Price-based filtering (Free/Paid)
- Multiple sorting options

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please open an issue on the repository.

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
