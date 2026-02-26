# Drawing Bot

A dynamic drawing bot application that can create and update drawings on a canvas.  
Built with **React** on the frontend and **C# (ASP.NET Core)** on the backend.

---

## Technologies

**Frontend:**
- React (v18+)
- TypeScript (optional)
- Zustand for state management
- Tailwind CSS / CSS Modules for styling
- SignalR for real-time updates

**Backend:**
- ASP.NET Core Web API
- Entity Framework Core for database access
- SQL Server / SQLite
- Newtonsoft.Json for JSON handling

---

## Project Structure

```
/client            # React frontend
    /src
        /components
        /hooks
        /services
        /store
/server            # C# backend API
    /Controllers
    /Data           # DbContext and DB setup
    /Models         # Drawing and layer models
    /Services       # Business logic
/docs              # Documentation and design notes
```

---

## Features

- Create new drawings on a canvas
- Update existing drawings while preserving previous elements
- Manage groups and objects within drawings
- Real-time drawing updates
- Layer and drawing history management
- Save and load drawings from the database

---

## Setup Instructions

### Backend (C#)

1. Open the `server` folder in Visual Studio.
2. Update `appsettings.json` with your database connection string.
3. Run migrations to create the database:
   ```bash
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```
4. Start the API:
   ```bash
   dotnet run
   ```

### Frontend (React)

1. Open the `client` folder in a terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app:
   ```bash
   npm start
   ```
4. Access the app at: `http://localhost:3000`

---

## Usage

- After starting both the API and frontend, create a new drawing on the canvas.
- Select objects, adjust position, size, and color.
- Click "Save" to update the database with your drawing.

---

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

MIT License © 2026