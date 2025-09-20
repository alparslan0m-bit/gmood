// Enhanced function to trigger confetti with better mobile optimizations
function triggerConfetti() {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    
    // Adjust confetti settings based on device capabilities
    const particleCount = isIOS ? 30 : (isMobile ? 50 : 100);
    const spread = isIOS ? 45 : (isMobile ? 60 : 70);
    const ticks = isIOS ? 100 : (isMobile ? 150 : 200);
    const scalar = isIOS ? 0.8 : (isMobile ? 1.0 : 1.2);
    
    // Use requestAnimationFrame for better performance
    requestAnimationFrame(() => {
        confetti({
            particleCount: particleCount,
            spread: spread,
            origin: { y: 0.6 },
            colors: ['#6366F1', '#8B5CF6', '#4ADE80', '#34D399'],
            ticks: ticks,
            scalar: scalar,
            shapes: isIOS ? ['circle'] : ['circle', 'square'],
            gravity: isIOS ? 0.8 : (isMobile ? 1.0 : 1.2),
            decay: isIOS ? 0.9 : (isMobile ? 0.92 : 0.94),
            drift: 0,
            startVelocity: isIOS ? 20 : (isMobile ? 25 : 30),
            disableForReducedMotion: false,
            useWorker: true // Use web worker for better performance
        });
    });
}

// Enhanced function to trigger success micro animation with better mobile support
function triggerSuccessMicroAnimation(element) {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // Force GPU acceleration for smoother animations on mobile
    element.style.transform = 'translateZ(0)';
    element.style.webkitTransform = 'translateZ(0)';
    element.style.willChange = 'transform';
    
    // Add mobile-specific classes
    if (isMobile) {
        element.classList.add('mobile-success-animation');
    }
    
    element.classList.add('success-pop');
    
    // Use requestAnimationFrame for smoother animation removal
    requestAnimationFrame(() => {
        setTimeout(() => {
            element.classList.remove('success-pop', 'mobile-success-animation');
            element.style.willChange = 'auto';
        }, 500);
    });
}

// Enhanced function to celebrate correct answer with better mobile optimizations
function celebrateCorrectAnswer(element) {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    
    // Add hardware acceleration classes for mobile
    element.classList.add('hardware-accelerated', 'smooth-animation');
    
    // Add mobile-specific animation class
    if (isMobile) {
        element.classList.add('mobile-celebration');
    }
    
    // Add success visual feedback
    triggerSuccessMicroAnimation(element);
    
    // Small confetti burst optimized for mobile
    const particleCount = isIOS ? 15 : (isMobile ? 25 : 30);
    const spread = isIOS ? 35 : (isMobile ? 40 : 50);
    const ticks = isIOS ? 60 : (isMobile ? 80 : 100);
    
    requestAnimationFrame(() => {
        confetti({
            particleCount: particleCount,
            spread: spread,
            origin: { y: 0.8 },
            colors: ['#4ADE80', '#34D399'],
            ticks: ticks,
            disableForReducedMotion: false,
            scalar: isIOS ? 0.7 : (isMobile ? 0.8 : 1),
            useWorker: true
        });
    });
    
    // Clean up classes after animation
    setTimeout(() => {
        element.classList.remove('hardware-accelerated', 'smooth-animation', 'mobile-celebration');
    }, 1000);
}

// Enhanced function for quiz completion celebration with mobile optimizations
function celebrateQuizCompletion(score, totalQuestions) {
    const successRate = score / totalQuestions;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    
    // Different celebrations based on performance
    if (successRate >= 0.8) { // 80% or better
        // Grand celebration optimized for mobile
        const duration = isMobile ? 2000 : 3000;
        const end = Date.now() + duration;
        const particleCount = isIOS ? 3 : (isMobile ? 5 : 7);

        (function frame() {
            requestAnimationFrame(() => {
                confetti({
                    particleCount: particleCount,
                    angle: 60,
                    spread: isIOS ? 45 : (isMobile ? 50 : 55),
                    origin: { x: 0 },
                    colors: ['#6366F1', '#8B5CF6', '#4ADE80'],
                    useWorker: true
                });
                confetti({
                    particleCount: particleCount,
                    angle: 120,
                    spread: isIOS ? 45 : (isMobile ? 50 : 55),
                    origin: { x: 1 },
                    colors: ['#6366F1', '#8B5CF6', '#4ADE80'],
                    useWorker: true
                });

                if (Date.now() < end) {
                    frame();
                }
            });
        }());
    } else if (successRate >= 0.6) { // 60% or better
        // Medium celebration
        requestAnimationFrame(() => {
            confetti({
                particleCount: isIOS ? 50 : (isMobile ? 75 : 100),
                spread: isIOS ? 55 : (isMobile ? 65 : 70),
                origin: { y: 0.6 },
                colors: ['#6366F1', '#8B5CF6', '#4ADE80'],
                ticks: isIOS ? 150 : (isMobile ? 175 : 200),
                useWorker: true
            });
        });
    } else {
        // Small celebration for completion
        requestAnimationFrame(() => {
            confetti({
                particleCount: isIOS ? 25 : (isMobile ? 35 : 50),
                spread: isIOS ? 40 : (isMobile ? 45 : 50),
                origin: { y: 0.7 },
                colors: ['#6366F1', '#8B5CF6'],
                ticks: isIOS ? 80 : (isMobile ? 90 : 100),
                useWorker: true
            });
        });
    }
}
