document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('focus-toggle');
    const resetButton = document.getElementById('reset-button'); 
    const body = document.body;
    const backgroundImage = document.getElementById('background-image');
    const clickCountElement = document.getElementById('click-count'); 

    const NUM_IMAGES = 3; 
    let imagePool = []; 
    let currentPoolIndex = 0; 
    let clickCount = 0; 

    body.classList.add('light-mode');

    function getRandomImageUrl() {
        const timestamp = new Date().getTime();
        return `https://picsum.photos/1920/1080?random=${timestamp}`; 
    }

    function loadNewImageIntoPool(indexToReplace) {
        const newImageUrl = getRandomImageUrl();
        const tempImage = new Image();
        
        tempImage.onload = () => {
            imagePool[indexToReplace] = newImageUrl;
        };
        
        tempImage.src = newImageUrl;
        return newImageUrl; 
    }

    function initializeImages(isReset = false) {
        imagePool = []; 

        for (let i = 0; i < NUM_IMAGES; i++) {
            imagePool[i] = loadNewImageIntoPool(i);
        }
        currentPoolIndex = 0;

        if (isReset) {
            backgroundImage.src = imagePool[0];
        } else {
             backgroundImage.src = imagePool[0];
        }
    }

    function resetState() {
        clickCount = 0;
        clickCountElement.textContent = clickCount;

        body.classList.remove('dark-mode');
        body.classList.add('light-mode');

        initializeImages(true); 

        console.log("State telah direset!");
    }

    function toggleMode() {
        clickCount++;
        clickCountElement.textContent = clickCount;

        const isDarkMode = body.classList.contains('dark-mode');
        if (isDarkMode) {
            body.classList.replace('dark-mode', 'light-mode');
        } else {
            body.classList.replace('light-mode', 'dark-mode');
        }

        setTimeout(() => {
            const nextPoolIndex = (currentPoolIndex + 1) % NUM_IMAGES; 
            
            backgroundImage.src = imagePool[nextPoolIndex]; 
            
            loadNewImageIntoPool(currentPoolIndex);
            
            currentPoolIndex = nextPoolIndex; 

        }, 1); 
    }

    initializeImages(false);

    toggleButton.addEventListener('click', toggleMode);
    resetButton.addEventListener('click', resetState); 
});