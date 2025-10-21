# Cosmic Particle Flow

An interactive particle system that creates mesmerizing visual effects in your browser. Move your mouse to interact with particles and watch them flow around the cosmic space!

## Features

- **Interactive Particles**: 150 particles that respond to your mouse movements
- **Dynamic Connections**: Particles connect to nearby neighbors, creating a web-like network
- **Gravity Toggle**: Turn gravity on/off to see particles fall or float freely
- **Color Themes**: Cycle through 4 different color schemes (Cyan, Magenta, Green, Orange)
- **Smooth Animations**: 60 FPS canvas-based rendering with particle physics
- **Responsive Design**: Works on desktop and mobile devices

## How to Use

1. Open `index.html` in your web browser
2. Move your mouse around the screen to interact with particles
3. Use the control buttons:
   - **Toggle Gravity**: Enable/disable gravitational pull on particles
   - **Toggle Connections**: Show/hide connection lines between particles
   - **Change Color Theme**: Cycle through different color palettes

## Technical Details

- Pure vanilla JavaScript (no frameworks required)
- HTML5 Canvas API for rendering
- Custom particle physics engine with:
  - Mouse repulsion/attraction
  - Velocity and friction
  - Wall collision detection
  - Proximity-based connections

## Browser Compatibility

Works on all modern browsers that support HTML5 Canvas:
- Chrome/Edge
- Firefox
- Safari
- Opera

## Demo

Just open `index.html` in your browser - no build step or server required!

## Customization

You can easily customize the experience by modifying `particles.js`:
- `numberOfParticles`: Change the number of particles (default: 150)
- `mouse.radius`: Adjust mouse interaction radius (default: 150)
- `maxDistance`: Modify connection distance (default: 120)
- `colorThemes`: Add your own color schemes

## License

Free to use and modify!
