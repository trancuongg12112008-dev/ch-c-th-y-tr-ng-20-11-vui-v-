// Xử lý nút "Đón nhận yêu thương"
const loveButton = document.getElementById('loveButton');
const welcomeScreen = document.getElementById('welcomeScreen');
const letterScreen = document.getElementById('letterScreen');
const envelope = document.getElementById('envelope');
const mainContent = document.getElementById('mainContent');
const backgroundMusic = document.getElementById('backgroundMusic');

loveButton.addEventListener('click', function() {
    // Phát nhạc nền
    backgroundMusic.play().catch(function(error) {
        console.log('Không thể phát nhạc tự động:', error);
    });
    
    // Ẩn màn hình chào và hiện lá thư
    welcomeScreen.style.animation = 'fadeOut 0.5s ease-out';
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        letterScreen.style.display = 'flex';
    }, 500);
});

// Xử lý click vào lá thư
envelope.addEventListener('click', function() {
    // Ẩn lá thư và hiện nội dung
    letterScreen.style.animation = 'fadeOut 0.5s ease-out';
    setTimeout(() => {
        letterScreen.style.display = 'none';
        mainContent.style.display = 'block';
        startWritingAnimation();
    }, 500);
});

// Hiệu ứng viết chữ
function startWritingAnimation() {
    const text = "Tập Thể Lớp 12A5\nChúc Thầy 20/11 Vui Vẻ";
    const writingText = document.getElementById('writingText');
    
    let charIndex = 0;
    let currentText = '';
    
    function typeWriter() {
        if (charIndex < text.length) {
            currentText += text.charAt(charIndex);
            writingText.innerHTML = currentText.replace(/\n/g, '<br>');
            
            charIndex++;
            setTimeout(typeWriter, 150);
        } else {
            showMessage();
        }
    }
    
    typeWriter();
}

function showMessage() {
    const messageContent = document.getElementById('messageContent');
    const heartIcon = document.getElementById('heartIcon');
    
    // Đợi 1 giây sau khi viết xong tiêu đề mới hiện lời chúc
    setTimeout(() => {
        messageContent.style.display = 'block';
        messageContent.style.opacity = '0';
        setTimeout(() => {
            messageContent.style.transition = 'opacity 1.5s ease-in';
            messageContent.style.opacity = '1';
        }, 50);
    }, 1000);
    
    // Hiện trái tim sau khi lời chúc hiện xong
    setTimeout(() => {
        heartIcon.style.display = 'block';
        heartIcon.style.opacity = '0';
        setTimeout(() => {
            heartIcon.style.transition = 'opacity 1s ease-in';
            heartIcon.style.opacity = '1';
        }, 50);
        startFireworks();
    }, 3000);
}

// Hiệu ứng pháo hoa
function createFirework(x, y) {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#3498db', '#e74c3c'];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 12;
        const velocity = 100 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        animateParticle(particle, vx, vy);
    }
}

function animateParticle(particle, vx, vy) {
    let x = parseFloat(particle.style.left);
    let y = parseFloat(particle.style.top);
    let opacity = 1;
    
    function update() {
        x += vx * 0.02;
        y += vy * 0.02;
        opacity -= 0.02;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(update);
        } else {
            particle.remove();
        }
    }
    
    update();
}

function startFireworks() {
    // Pháo hoa khi click
    document.addEventListener('click', function(e) {
        createFirework(e.clientX, e.clientY);
    });
    
    // Pháo hoa tự động
    setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        if (Math.random() > 0.7) {
            createFirework(x, y);
        }
    }, 3000);
}

// Thêm animation fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
`;
document.head.appendChild(style);

// Xử lý gallery ảnh
const heartButton = document.getElementById('heartButton');
const photoGallery = document.getElementById('photoGallery');

let currentPhotoIndex = 0;
const photoSlides = document.querySelectorAll('.photo-slide');
const totalPhotos = photoSlides.length;
let autoSlideInterval = null;

// Mở gallery khi bấm trái tim
heartButton.addEventListener('click', function(e) {
    e.stopPropagation(); // Ngăn pháo hoa khi click
    photoGallery.style.display = 'flex';
    showPhoto(0);
    startAutoSlide();
});

// Bắt đầu tự động chuyển ảnh
function startAutoSlide() {
    stopAutoSlide(); // Dừng interval cũ nếu có
    let slideCount = 0;
    autoSlideInterval = setInterval(() => {
        currentPhotoIndex = (currentPhotoIndex + 1) % totalPhotos;
        showPhoto(currentPhotoIndex);
        slideCount++;
        
        // Sau khi xem hết 1 vòng (4 ảnh), tự động mở form lời nhắn
        if (slideCount >= totalPhotos) {
            stopAutoSlide();
            photoGallery.style.display = 'none';
            showMessageForm();
        }
    }, 2000); // Chuyển ảnh mỗi 2 giây
}

// Dừng tự động chuyển ảnh
function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

// Hiển thị ảnh
function showPhoto(index) {
    photoSlides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.remove('exit');
            slide.classList.add('active');
        } else if (slide.classList.contains('active')) {
            slide.classList.remove('active');
            slide.classList.add('exit');
            setTimeout(() => {
                slide.classList.remove('exit');
            }, 600);
        } else {
            slide.classList.remove('active', 'exit');
        }
    });
}

// Xử lý form lời nhắn
const messageFormScreen = document.getElementById('messageFormScreen');
const teacherMessage = document.getElementById('teacherMessage');
const submitButton = document.getElementById('submitButton');
const thankYouScreen = document.getElementById('thankYouScreen');
const teacherMessageDisplay = document.getElementById('teacherMessageDisplay');
const closeThankYouButton = document.getElementById('closeThankYouButton');

function showMessageForm() {
    messageFormScreen.style.display = 'flex';
}

// Gửi lời nhắn
submitButton.addEventListener('click', function() {
    const message = teacherMessage.value.trim();
    if (message) {
        teacherMessageDisplay.innerHTML = `<p>"${message}"</p><p class="teacher-name">- Thầy Ngô Nguyễn Quang Trường</p>`;
        messageFormScreen.style.display = 'none';
        thankYouScreen.style.display = 'flex';
    } else {
        alert('Vui lòng nhập lời nhắn!');
    }
});

// Đóng màn hình cảm ơn
closeThankYouButton.addEventListener('click', function() {
    thankYouScreen.style.display = 'none';
});
