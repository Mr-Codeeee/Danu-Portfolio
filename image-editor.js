// Image Editor Variables
let currentImage = null;
let imageScale = 1;
let imageRotation = 0;
let imageX = 0;
let imageY = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let flipH = false;
let flipV = false;
let canvas = null;
let previewCanvas = null;
let ctx = null;
let previewCtx = null;
const CANVAS_SIZE = 400;
const PREVIEW_SIZE = 150;

// Initialize editor
function initImageEditor() {
    canvas = document.getElementById('editor-canvas');
    previewCanvas = document.getElementById('preview-canvas');
    
    if (!canvas || !previewCanvas) {
        // Elements not loaded yet, try again later
        setTimeout(initImageEditor, 100);
        return;
    }
    
    ctx = canvas.getContext('2d');
    previewCtx = previewCanvas.getContext('2d');
    
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    previewCanvas.width = PREVIEW_SIZE;
    previewCanvas.height = PREVIEW_SIZE;
    
    // Make canvas draggable
    canvas.addEventListener('mousedown', startDrag);
    canvas.addEventListener('mousemove', drag);
    canvas.addEventListener('mouseup', endDrag);
    canvas.addEventListener('mouseleave', endDrag);
    
    // Touch events for mobile
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('touchend', endDrag);
}

// Open image editor modal
function openImageEditor() {
    const imageUrl = document.getElementById('profile-image-url').value.trim();
    if (!imageUrl) {
        showMessage('Please upload or enter an image URL first.', 'error');
        return;
    }
    
    const modal = document.getElementById('image-editor-modal');
    modal.style.display = 'block';
    
    // Load image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function() {
        currentImage = img;
        resetImageTransform();
        drawImage();
    };
    img.onerror = function() {
        showMessage('Error loading image. Please check the URL.', 'error');
        closeImageEditor();
    };
    img.src = imageUrl;
}

// Close image editor modal
function closeImageEditor() {
    const modal = document.getElementById('image-editor-modal');
    modal.style.display = 'none';
}

// Reset image transform
function resetImageTransform() {
    imageScale = 1;
    imageRotation = 0;
    imageX = 0;
    imageY = 0;
    flipH = false;
    flipV = false;
    document.getElementById('zoom-slider').value = 100;
    document.getElementById('rotate-slider').value = 0;
    document.getElementById('zoom-value').textContent = '100%';
    document.getElementById('rotate-value').textContent = '0°';
    drawImage();
}

// Update zoom
function updateZoom(value) {
    imageScale = value / 100;
    document.getElementById('zoom-value').textContent = value + '%';
    drawImage();
}

// Update rotation
function updateRotate(value) {
    imageRotation = parseInt(value);
    document.getElementById('rotate-value').textContent = value + '°';
    drawImage();
}

// Flip horizontal
function flipHorizontal() {
    flipH = !flipH;
    drawImage();
}

// Flip vertical
function flipVertical() {
    flipV = !flipV;
    drawImage();
}

// Draw image on canvas
function drawImage() {
    if (!currentImage) return;
    
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    // Draw background
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    // Draw grid pattern
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, CANVAS_SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(CANVAS_SIZE, i);
        ctx.stroke();
    }
    
    // Draw crop circle overlay
    ctx.save();
    ctx.beginPath();
    ctx.arc(CANVAS_SIZE / 2, CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 10, 0, Math.PI * 2);
    ctx.clip();
    
    // Calculate image dimensions and position
    const centerX = CANVAS_SIZE / 2;
    const centerY = CANVAS_SIZE / 2;
    
    ctx.save();
    ctx.translate(centerX + imageX, centerY + imageY);
    ctx.rotate((imageRotation * Math.PI) / 180);
    ctx.scale(flipH ? -imageScale : imageScale, flipV ? -imageScale : imageScale);
    
    // Draw image centered
    const imgWidth = currentImage.width;
    const imgHeight = currentImage.height;
    const maxDim = Math.max(imgWidth, imgHeight);
    const scale = (CANVAS_SIZE * 1.5) / maxDim; // Scale to fit canvas
    
    ctx.drawImage(
        currentImage,
        -imgWidth * scale / 2,
        -imgHeight * scale / 2,
        imgWidth * scale,
        imgHeight * scale
    );
    
    ctx.restore();
    ctx.restore();
    
    // Draw crop circle border
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(centerX, centerY, CANVAS_SIZE / 2 - 10, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw preview
    drawPreview();
}

// Draw preview
function drawPreview() {
    if (!currentImage) return;
    
    previewCtx.clearRect(0, 0, PREVIEW_SIZE, PREVIEW_SIZE);
    
    // Create circular clipping
    previewCtx.save();
    previewCtx.beginPath();
    previewCtx.arc(PREVIEW_SIZE / 2, PREVIEW_SIZE / 2, PREVIEW_SIZE / 2, 0, Math.PI * 2);
    previewCtx.clip();
    
    const centerX = PREVIEW_SIZE / 2;
    const centerY = PREVIEW_SIZE / 2;
    
    previewCtx.save();
    previewCtx.translate(centerX + (imageX * PREVIEW_SIZE / CANVAS_SIZE), centerY + (imageY * PREVIEW_SIZE / CANVAS_SIZE));
    previewCtx.rotate((imageRotation * Math.PI) / 180);
    previewCtx.scale(flipH ? -imageScale : imageScale, flipV ? -imageScale : imageScale);
    
    const imgWidth = currentImage.width;
    const imgHeight = currentImage.height;
    const maxDim = Math.max(imgWidth, imgHeight);
    const scale = (PREVIEW_SIZE * 1.5) / maxDim;
    
    previewCtx.drawImage(
        currentImage,
        -imgWidth * scale / 2,
        -imgHeight * scale / 2,
        imgWidth * scale,
        imgHeight * scale
    );
    
    previewCtx.restore();
    previewCtx.restore();
}

// Drag functionality
function startDrag(e) {
    isDragging = true;
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
        dragStartX = e.touches[0].clientX - rect.left;
        dragStartY = e.touches[0].clientY - rect.top;
    } else {
        dragStartX = e.clientX - rect.left;
        dragStartY = e.clientY - rect.top;
    }
    canvas.style.cursor = 'grabbing';
}

function drag(e) {
    if (!isDragging) return;
    e.preventDefault();
    
    const rect = canvas.getBoundingClientRect();
    let currentX, currentY;
    
    if (e.touches) {
        currentX = e.touches[0].clientX - rect.left;
        currentY = e.touches[0].clientY - rect.top;
    } else {
        currentX = e.clientX - rect.left;
        currentY = e.clientY - rect.top;
    }
    
    const deltaX = currentX - dragStartX;
    const deltaY = currentY - dragStartY;
    
    imageX += deltaX;
    imageY += deltaY;
    
    dragStartX = currentX;
    dragStartY = currentY;
    
    drawImage();
}

function endDrag() {
    isDragging = false;
    canvas.style.cursor = 'grab';
}

// Touch event handlers
function handleTouchStart(e) {
    e.preventDefault();
    startDrag(e);
}

function handleTouchMove(e) {
    e.preventDefault();
    drag(e);
}

// Apply crop and save
function applyCrop() {
    if (!currentImage) return;
    
    // Create a temporary canvas for cropping
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = CANVAS_SIZE;
    tempCanvas.height = CANVAS_SIZE;
    const tempCtx = tempCanvas.getContext('2d');
    
    // Draw the cropped circular image
    tempCtx.save();
    tempCtx.beginPath();
    tempCtx.arc(CANVAS_SIZE / 2, CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 10, 0, Math.PI * 2);
    tempCtx.clip();
    
    const centerX = CANVAS_SIZE / 2;
    const centerY = CANVAS_SIZE / 2;
    
    tempCtx.save();
    tempCtx.translate(centerX + imageX, centerY + imageY);
    tempCtx.rotate((imageRotation * Math.PI) / 180);
    tempCtx.scale(flipH ? -imageScale : imageScale, flipV ? -imageScale : imageScale);
    
    const imgWidth = currentImage.width;
    const imgHeight = currentImage.height;
    const maxDim = Math.max(imgWidth, imgHeight);
    const scale = (CANVAS_SIZE * 1.5) / maxDim;
    
    tempCtx.drawImage(
        currentImage,
        -imgWidth * scale / 2,
        -imgHeight * scale / 2,
        imgWidth * scale,
        imgHeight * scale
    );
    
    tempCtx.restore();
    tempCtx.restore();
    
    // Convert to data URL
    const dataUrl = tempCanvas.toDataURL('image/png', 0.95);
    
    // Update the profile image URL field
    document.getElementById('profile-image-url').value = dataUrl;
    updateProfilePreview(dataUrl);
    
    // Show edit button
    document.getElementById('edit-image-btn').style.display = 'block';
    
    closeImageEditor();
    showMessage('Image adjusted successfully! Click "Save Profile" to apply changes.', 'success');
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initImageEditor, 100);
        
        // Show edit button if image exists
        const imageUrl = document.getElementById('profile-image-url');
        if (imageUrl) {
            imageUrl.addEventListener('input', function() {
                const editBtn = document.getElementById('edit-image-btn');
                if (editBtn && this.value.trim()) {
                    editBtn.style.display = 'block';
                }
            });
        }
    });
} else {
    setTimeout(initImageEditor, 100);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('image-editor-modal');
    if (event.target === modal) {
        closeImageEditor();
    }
}

