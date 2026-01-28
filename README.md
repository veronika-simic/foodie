# Foodies

**Foodies** is a simple recipe-sharing web app built with **Next.js** and **React**.  
It allows users to browse a list of recipes and add their own, which then appear in the main list.

## Features

- View a list of recipes
- Add your own recipes
- URL-friendly slugs for each recipe
- XSS protection for user-submitted content
- Local SQLite database for data storage

## Tech Stack

- **Next.js**
- **React 19**
- **better-sqlite3**
- **slugify**
- **xss**
- **ESLint**

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/veronika-simic/foodies.git
cd foodies
npm install
```

## How It Works

- Recipes are stored in a local SQLite database
- User input is sanitized to prevent XSS attacks
- Each recipe is assigned a clean, readable slug
- Newly added recipes automatically appear in the recipe list

## Future Improvements

- Recipe images
- Categories or tags
- Edit and delete recipes
- User authentication

## License

This project is intended for learning and personal use.  
Feel free to fork and modify it.
