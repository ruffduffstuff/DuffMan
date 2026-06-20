# Pac-Man GIF Edition

A simple browser-based Pac-Man-style game built with HTML, CSS, and JavaScript.

## Features

- Single playable level
- Keyboard controls
- Collectible pellets
- Basic ghost AI
- Custom Pac-Man GIF support
- End-of-level popup GIF
- No build tools or dependencies required

## Project Structure

```text
pacman-gif-game/
├── index.html
├── style.css
├── game.js
├── assets/
│   ├── pacman.gif
│   ├── ghost.png
│   └── win.gif
└── README.md
```

## Controls

- ↑ Up Arrow
- ↓ Down Arrow
- ← Left Arrow
- → Right Arrow

## Running Locally

1. Download or clone this repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/pacman-gif-game.git
   ```

2. Open the project folder.

3. Launch `index.html` in your browser.

Alternatively, use a local web server for the best experience.

## Customizing the Pac-Man GIF

Replace the file:

```text
assets/pacman.gif
```

Or update the image source in `game.js`:

```javascript
pacmanGif.src = "assets/my-custom-pacman.gif";
```

You can also use an external GIF URL:

```javascript
pacmanGif.src = "https://example.com/pacman.gif";
```

## Customizing the End Popup GIF

Replace:

```text
assets/win.gif
```

Or update the image source dynamically:

```javascript
document.getElementById("endGif").src =
  "https://example.com/celebration.gif";
```

## Deploying to GitHub Pages

1. Push the repository to GitHub.
2. Open your repository settings.
3. Select **Pages**.
4. Under **Build and deployment**, choose:

   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`

5. Save your changes.

Your game will be published at:

```text
https://YOUR_USERNAME.github.io/pacman-gif-game/
```

## Technologies Used

- HTML5 Canvas
- CSS3
- Vanilla JavaScript

## License

Feel free to use, modify, and share this project.