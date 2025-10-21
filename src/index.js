import * as cornerstone from 'cornerstone-core';
import * as cornerstoneWADOImageLoader from 'cornerstone-wado-image-loader';
import * as dicomParser from 'dicom-parser';
import './styles.css';

// Initialize cornerstone WADO Image Loader
cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

// Configure the WADO Image Loader
cornerstoneWADOImageLoader.configure({
    beforeSend: function(xhr) {
        // Add custom headers here if needed
    }
});

class DicomViewer {
    constructor() {
        this.element = null;
        this.currentImageId = null;
        this.isInverted = false;
        this.init();
    }

    init() {
        // Get DOM elements
        this.element = document.getElementById('dicomImage');
        const fileInput = document.getElementById('fileInput');
        const resetBtn = document.getElementById('resetBtn');
        const invertBtn = document.getElementById('invertBtn');

        // Enable the dicom canvas element
        cornerstone.enable(this.element);

        // Event listeners
        fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        resetBtn.addEventListener('click', () => this.resetImage());
        invertBtn.addEventListener('click', () => this.toggleInvert());

        // Add mouse tools
        this.setupMouseTools();
    }

    setupMouseTools() {
        const element = this.element;

        // Variables to track mouse state
        let lastX = 0;
        let lastY = 0;
        let mouseDown = false;
        let mouseButton = 0;

        // Mouse down event
        element.addEventListener('mousedown', (e) => {
            mouseDown = true;
            mouseButton = e.button;
            lastX = e.pageX;
            lastY = e.pageY;
            e.preventDefault();
        });

        // Mouse move event
        element.addEventListener('mousemove', (e) => {
            if (!mouseDown || !this.currentImageId) return;

            const deltaX = e.pageX - lastX;
            const deltaY = e.pageY - lastY;
            lastX = e.pageX;
            lastY = e.pageY;

            const viewport = cornerstone.getViewport(element);

            if (mouseButton === 0) {
                // Left mouse button - Window/Level
                viewport.voi.windowWidth += deltaX;
                viewport.voi.windowCenter += deltaY;
            } else if (mouseButton === 2) {
                // Right mouse button - Pan
                viewport.translation.x += deltaX / viewport.scale;
                viewport.translation.y += deltaY / viewport.scale;
            }

            cornerstone.setViewport(element, viewport);
            e.preventDefault();
        });

        // Mouse up event
        element.addEventListener('mouseup', () => {
            mouseDown = false;
        });

        // Prevent context menu on right click
        element.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });

        // Mouse wheel for zoom
        element.addEventListener('wheel', (e) => {
            if (!this.currentImageId) return;

            const viewport = cornerstone.getViewport(element);
            const delta = e.deltaY < 0 ? 0.1 : -0.1;
            viewport.scale += delta;
            viewport.scale = Math.max(0.1, viewport.scale);

            cornerstone.setViewport(element, viewport);
            e.preventDefault();
        });
    }

    async handleFileSelect(event) {
        const file = event.target.files[0];
        if (!file) return;

        try {
            // Create a URL for the file
            const imageId = cornerstoneWADOImageLoader.wadouri.fileManager.add(file);
            this.currentImageId = imageId;

            // Load and display the image
            const image = await cornerstone.loadImage(imageId);
            cornerstone.displayImage(this.element, image);

            // Extract and display metadata
            this.displayMetadata(image);

            // Reset invert state
            this.isInverted = false;

            console.log('DICOM image loaded successfully');
        } catch (error) {
            console.error('Error loading DICOM file:', error);
            this.showError('Failed to load DICOM file. Please ensure the file is a valid DICOM image.');
        }
    }

    displayMetadata(image) {
        const infoDiv = document.getElementById('imageInfo');

        // Extract metadata from the DICOM dataset
        const dataSet = image.data;
        let metadata = {};

        try {
            // Common DICOM tags
            metadata.patientName = this.getTagValue(dataSet, 'x00100010') || 'N/A';
            metadata.patientId = this.getTagValue(dataSet, 'x00100020') || 'N/A';
            metadata.studyDate = this.getTagValue(dataSet, 'x00080020') || 'N/A';
            metadata.modality = this.getTagValue(dataSet, 'x00080060') || 'N/A';
            metadata.studyDescription = this.getTagValue(dataSet, 'x00081030') || 'N/A';
        } catch (error) {
            console.warn('Error extracting metadata:', error);
        }

        // Display image dimensions
        const width = image.width;
        const height = image.height;

        infoDiv.innerHTML = `
            <p><strong>Patient Name:</strong> ${metadata.patientName}</p>
            <p><strong>Patient ID:</strong> ${metadata.patientId}</p>
            <p><strong>Study Date:</strong> ${metadata.studyDate}</p>
            <p><strong>Modality:</strong> ${metadata.modality}</p>
            <p><strong>Study Description:</strong> ${metadata.studyDescription}</p>
            <p><strong>Image Dimensions:</strong> ${width} x ${height}</p>
            <p><strong>Pixel Spacing:</strong> ${image.rowPixelSpacing?.toFixed(2) || 'N/A'} x ${image.columnPixelSpacing?.toFixed(2) || 'N/A'} mm</p>
        `;
    }

    getTagValue(dataSet, tag) {
        try {
            return dataSet.string(tag);
        } catch (error) {
            return null;
        }
    }

    resetImage() {
        if (!this.currentImageId) return;

        const viewport = cornerstone.getDefaultViewport(this.element.canvas, this.element.image);
        viewport.invert = this.isInverted;
        cornerstone.setViewport(this.element, viewport);
    }

    toggleInvert() {
        if (!this.currentImageId) return;

        this.isInverted = !this.isInverted;
        const viewport = cornerstone.getViewport(this.element);
        viewport.invert = this.isInverted;
        cornerstone.setViewport(this.element, viewport);
    }

    showError(message) {
        const infoDiv = document.getElementById('imageInfo');
        infoDiv.innerHTML = `<p style="color: red;"><strong>Error:</strong> ${message}</p>`;
    }
}

// Initialize the viewer when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DicomViewer();
    });
} else {
    new DicomViewer();
}
