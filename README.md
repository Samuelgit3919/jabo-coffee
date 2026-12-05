# Jabo Coffee: QR menu website

React front end, Node.js (Express) back end, **PostgreSQL** database. Languages: English (default), Afaan Oromo, Amharic.

## Run it on your computer
1. Install **Node.js 22.13 or newer**.
2. Install **PostgreSQL** (postgresql.org/download) and remember the password you give the `postgres` user.
   If you have Docker instead, run `docker compose up -d` in this folder.
3. Copy `server/.env.example` to `server/.env` and put your PostgreSQL password in `DATABASE_URL`.
   Characters such as `@ : / #` in the password must be URL-encoded (`@` becomes `%40`).
4. In this folder run:

       npm run setup
       npm start

   The database, tables and sample content are created automatically.
5. The terminal prints your admin **username and password** the first time. Write it down.
6. Website: http://localhost:4000   Admin: http://localhost:4000/admin

Forgot the password? `npm run reset-password -- YourNewPassword`

## Folder structure

    jabo-coffee/
    ├── client/                 React front end
    ├── server/                 Node.js back end
    │   ├── src/
    │   │   ├── server.js       starts the app
    │   │   ├── app.js          Express setup
    │   │   ├── config/         settings read from .env
    │   │   ├── db/             connection, schema.sql, sample data
    │   │   ├── routes/         API addresses
    │   │   ├── controllers/    handle each request and response
    │   │   ├── services/       business logic and database queries
    │   │   ├── validators/     check incoming data
    │   │   ├── middleware/     sign-in check, rate limit, upload, errors
    │   │   └── utils/          small shared helpers
    │   ├── scripts/            reset-password
    │   ├── tests/              API test
    │   └── .env.example
    └── docker-compose.yml      optional local PostgreSQL

A request travels: route → middleware → controller → service → database.

## Using the admin panel
| Tab | What you can do |
|---|---|
| Menu items | Add, edit, delete, disable/enable, mark sold out, reorder, add photos, feature on the home page |
| Categories | Add, edit, delete, disable, reorder |
| Gallery | Add, edit, delete, disable and reorder photos |
| Page content | Shop name, currency, home headline, About story and photo, address, hours, phone, email, map, social links |
| Messages | Read messages sent from the Contact page |
| QR code | Download the code (PNG/SVG) or print a table card |
| Account | Change username and password |

Disabled entries are hidden from customers but kept in admin. If an Oromo or Amharic field is empty, English is shown.

## Put it online
The QR code only works for customers once the site is on the internet.

1. You need Node.js hosting, a PostgreSQL database, and a **persistent disk** for uploaded photos.
2. Upload this folder, then set:
   - Build command: `npm run setup`
   - Start command: `npm start`
   - `DATABASE_URL`: the connection string from your database provider
   - `DATABASE_SSL=true` if the provider requires SSL
   - `ADMIN_PASSWORD`: your first password (set before the first start)
   - `DATA_DIR`: a folder on the persistent disk, e.g. `/var/data/jabo`
3. Turn on **HTTPS** and connect your domain.
4. Sign in on the live site, open **QR code**, check the address ends in `/menu`, then print.

`TRUST_PROXY` defaults to 1 (one reverse proxy in front). Set it to 0 if Node faces the internet directly.

## Backups
Back up both the database and the photos:

    pg_dump "YOUR_DATABASE_URL" > jabo-backup.sql

and copy `server/data/uploads` (or `DATA_DIR/uploads`).

## Developing
Run `npm run dev:server` and `npm run dev:client` in two terminals, then open http://localhost:5173. `npm test` runs the back-end test (needs PostgreSQL; set `TEST_DATABASE_URL` if your login differs from `postgres:postgres`).

## Before launch
- Replace the sample menu, prices, pictures, address, phone, email and About text.
- Ask a native speaker to check the Afaan Oromo and Amharic wording. Interface words are in `client/src/i18n.js`.
