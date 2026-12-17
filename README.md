# Eashita Borade — Personal Portfolio

A responsive portfolio website with a light mint-and-teal visual theme, gentle animations, project galleries, skills, education and a contact form.

## Tech stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: MySQL
- Animation: CSS keyframes + Intersection Observer (no animation library required)

## Project setup
1. Install Node.js LTS and MySQL Server.
2. Open this folder in VS Code.
3. In MySQL Workbench, open and execute `database.sql` to create the `eashita_portfolio` database and tables.
4. Copy `.env.example` to a new file named `.env` in this folder.
5. Add your local MySQL password in `.env`:

   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=eashita_portfolio
   ```

6. In the VS Code terminal, run:

   ```bash
   npm.cmd install
   npm.cmd run dev
   ```

   On macOS/Linux, use `npm install` and `npm run dev`.

7. Visit `http://localhost:3000`.

## MySQL note
This starter SQL is intended for a fresh database. If you already created the old `projects` table before this updated version, add the image column once in MySQL Workbench:

```sql
ALTER TABLE projects ADD COLUMN image_path VARCHAR(100) DEFAULT NULL;
```

If the old project rows already exist, update their image keys:

```sql
UPDATE projects SET image_path = 'plan-karo' WHERE title LIKE 'Plan Karo%';
UPDATE projects SET image_path = 'chocolate-mart' WHERE title LIKE 'Chocolate Mart%';
UPDATE projects SET image_path = 'wellmind' WHERE title LIKE 'WellMind%';
```

Avoid executing the three `INSERT` statements repeatedly, or duplicate project cards will appear. For an already populated database, use the `ALTER TABLE` and `UPDATE` statements instead.

## Project screenshots
The three supplied WellMind screenshots are in `public/images/`. Plan Karo and Chocolate Mart currently use designed placeholders; replace them when you provide those screenshots.

## API routes
- `GET /api/projects` — reads project cards from MySQL.
- `POST /api/contact` — validates and stores contact form messages in MySQL.

## Deployment
The static frontend can be hosted on a Node-compatible platform such as Render or Railway, with a managed MySQL database. Netlify/Vercel static hosting alone will not run this Express server without adapting the backend to serverless functions. Configure environment variables securely on the hosting platform; never upload `.env` or publish database passwords.
