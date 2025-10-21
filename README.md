# DICOM Viewer

A simple, web-based DICOM (Digital Imaging and Communications in Medicine) viewer for viewing medical images directly in your browser.

## Features

- Load and display DICOM files (.dcm, .dicom)
- Interactive image manipulation:
  - **Window/Level adjustment** - Left click and drag to adjust brightness and contrast
  - **Pan** - Right click and drag to move the image
  - **Zoom** - Use mouse wheel to zoom in and out
- Display patient and study metadata
- Invert image colors
- Reset image to original state
- Clean, modern user interface

## Technologies Used

- **Cornerstone.js** - Medical image rendering engine
- **Cornerstone WADO Image Loader** - DICOM file loading
- **dicom-parser** - DICOM file parsing
- **Webpack** - Module bundler

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd CCDicomViewer
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Mode

Run the development server with hot reload:

```bash
npm run dev
```

This will start a development server at `http://localhost:8080` and automatically open it in your browser.

### Production Build

Build the application for production:

```bash
npm run build
```

Then serve the `dist` folder:

```bash
npm start
```

The application will be available at `http://localhost:8080`.

## How to Use

1. Open the application in your web browser
2. Click the "Choose DICOM File" button
3. Select a DICOM file from your computer (files with .dcm or .dicom extension)
4. The image will be displayed in the viewer
5. Use the mouse controls to interact with the image:
   - **Left click + drag**: Adjust window/level (brightness and contrast)
   - **Right click + drag**: Pan the image
   - **Mouse wheel**: Zoom in and out
6. Use the buttons:
   - **Reset**: Reset the image to its original state
   - **Invert**: Invert the image colors

## Metadata Display

The viewer automatically extracts and displays the following information from DICOM files:

- Patient Name
- Patient ID
- Study Date
- Modality (e.g., CT, MRI, X-Ray)
- Study Description
- Image Dimensions
- Pixel Spacing

## Browser Compatibility

This application works in all modern browsers that support:
- ES6+ JavaScript
- Canvas API
- FileReader API

Tested browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Project Structure

```
CCDicomViewer/
├── src/
│   ├── index.html          # Main HTML file
│   ├── index.js            # Main JavaScript application
│   └── styles.css          # CSS styles
├── dist/                   # Build output (generated)
├── package.json            # Project dependencies
├── webpack.config.js       # Webpack configuration
└── README.md              # This file
```

## Sample DICOM Files

To test the viewer, you can download sample DICOM files from:
- [Medical Connections DICOM Dataset](https://www.pcir.org/researchers/downloads_available.html)
- [OsiriX DICOM Sample Images](https://www.osirix-viewer.com/resources/dicom-image-library/)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
