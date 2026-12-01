### /visuals
- **`/shader`** - Ripple pattern 
- **`/logopulse`** - Logo and frequency ring 
- **`/webgl`** - Context, shader programs, and the fullscreen triangle
- **`/audio`** - Frequency bands and waveform shape
- **`/hooks`** - Canvas resizing, page visibility, and animation refs
- **`ShaderVisual.jsx`** - Shader and logo overlay orchestrator
- **`ShaderControls.jsx`** - Play, stop, loop, and scrub controls
- **`demoTrack.js`** - Audio sequence
- **`useShaderDemoTrack.js`** - Playback and analysers
- **`getCanvasDrawingSize.js`** - Canvas size in CSS pixels

### How it works
- Play a four-bar loop of drums and a triangle lead
- Send the mix to two analysers, one for the ripples and one for the logo ring
- Send the lead alone to a third analyser so the rings can follow its waveform
- Draw the shader across the canvas, then the logo and its ring on top
- Pause drawing when the tab is hidden
