// Image fallback handler
document.addEventListener('DOMContentLoaded', function () {
    // Handle missing images with placeholder
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function () {
            const width = this.naturalWidth || 800;
            const height = this.naturalHeight || 600;
            const text = encodeURIComponent(this.alt || 'Image');
            this.src = `https://via.placeholder.com/${width}x${height}/008B8B/FFFFFF?text=${text}`;
        });
    });
});
