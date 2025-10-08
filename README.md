# Blog Dashboard Charts

A React dashboard displaying **posts per user** and **posts distribution by city** using Recharts.

## Tools Used

- **React** – Frontend library for building user interfaces
- **Vite** – Build tool and development server
- **Recharts** – Charting library for React
- **Lucide React** – Icon library for React
- **Sass** – CSS preprocessor
- **TypeScript** – Typed superset of JavaScript
- **ESLint** – Linting tool for code quality


## Getting Started

To get started with this project, follow these steps:

1. Clone the repository by running `git clone <your-repo-url>`
2. cd blog-dashboard
4. Install the dependencies by running `npm install or yarn install`
5. Start the development server by running `npm run dev or yarn dev`
6. Open the project in your favorite code editor or IDE.
7. Start making changes to the project by modifying the source code.


## Brief Approach 

The dashboard is built with React and TypeScript for type safety and maintainability. Data is fetched from the JSONPlaceholder API for users and posts. The top section displays charts summarizingNumber of Posts Per User and posts distribution by  city insights using a lightweight recharts library. Below the charts, a filter bar allows filtering posts by username and searching by title or body text. The posts table displays paginated posts with columns for Id, Title, Body, Username, and Email, implementing frontend pagination for a smooth user experience. The layout is fully responsive, and loading/error states are handled gracefully to ensure a seamless user interface.