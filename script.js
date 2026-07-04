document.addEventListener("DOMContentLoaded", () => {
    const page1 = document.getElementById("page-1");
    const page2 = document.getElementById("page-2");
    const page3 = document.getElementById("page-3");
    
    const sealBtn = document.getElementById("seal-btn");
    const bgMusic = document.getElementById("bgMusic");
    
    // Các lớp bánh mới
    const layer1 = document.getElementById("layer1");
    const layer2 = document.getElementById("layer2");
    const layer3 = document.getElementById("layer3");
    const cakeFace = document.getElementById("cake-face");
    const cakeSprinkles = document.getElementById("cake-sprinkles");
    
    const icing = document.getElementById("icing-layer");
    const candles = document.getElementById("candle-layer");
    const flames = document.querySelectorAll(".flame"); 
    
    const garyImg = document.getElementById("gary-img");
    const garySpeech = document.getElementById("gary-speech"); 
    const firefliesContainer = document.getElementById("fireflies-container");
    const instruction = document.getElementById("instruction");
    const blowBtn = document.getElementById("blow-btn");
    const fireworksText = document.getElementById("fireworks-text");

    let blowClicks = 0; 

    sealBtn.addEventListener("click", () => {
        page1.classList.remove("active");
        page2.classList.add("active");
        
        bgMusic.play().catch(e => console.log("Trình duyệt chặn autoplay audio"));

        // TIMELINE ANIMATION LẦN LƯỢT THEO YÊU CẦU:
        // 1. Lớp Matcha dưới cùng
        setTimeout(() => { layer1.classList.add("anim-drop"); }, 200);
        // 2. Lớp Trắng giữa
        setTimeout(() => { layer2.classList.add("anim-drop"); }, 500);
        // 3. Lớp Matcha trên cùng
        setTimeout(() => { layer3.classList.add("anim-drop"); }, 800);
        
        // 4. Kẹo cốm và khuôn mặt chớp mắt bật ra
        setTimeout(() => { 
            cakeFace.classList.add("show-item", "anim-pop");
            cakeSprinkles.classList.add("show-item", "anim-pop");
        }, 1100);

        // 5. Lớp kem hồng dâu rớt xuống
        setTimeout(() => { icing.classList.add("anim-drop"); }, 1500);
        
        // 6. Nến rơi xuống
        setTimeout(() => { candles.classList.add("anim-drop"); }, 1900);
        
        // 7. Thắp nến, tắt đèn, hiện Gary
        setTimeout(() => {
            flames.forEach(flame => { flame.classList.add("flame-on"); });
            document.body.classList.add("dark-mode");
            
            garyImg.classList.add("show-item");
            firefliesContainer.classList.remove("hide-item");
            firefliesContainer.classList.add("show-item");
        }, 2800);

        // 8. Đợi 10 giây sau đó mới hiện chữ và nút thổi nến
        setTimeout(() => {
            instruction.classList.add("show-item");
            blowBtn.classList.add("show-item");
        }, 10000);
    });

    blowBtn.addEventListener("click", () => {
        if (blowClicks === 0) {
            garySpeech.classList.add("show-bubble");
            blowBtn.innerText = "Chúc điều ước của cậu thành hiện thực! 💨"; 
            blowClicks++; 
            // --- THÊM HIỆU ỨNG GÕ CHỮ ---
            const fullText = "Nhớ nhắm mắt ước một điều nha! ✨";
            let charIndex = 0;
            garySpeech.textContent = ""; // Đảm bảo làm rỗng trước khi gõ
            
            const typeWriter = setInterval(() => {
                if (charIndex < fullText.length) {
                    garySpeech.textContent = fullText.substring(0, charIndex + 1);
                    charIndex++;
                } else {
                    clearInterval(typeWriter); // Gõ xong thì dừng
                }
            }, 50); // Tốc độ gõ 50ms/ký tự (Bạn có thể chỉnh số này)
            // ----------------------------
        } 
        else if (blowClicks === 1) {
            garySpeech.classList.remove("show-bubble"); 
            firefliesContainer.classList.remove("show-item");
            firefliesContainer.classList.add("hide-item");
            flames.forEach(flame => {
                flame.classList.remove("flame-on");
                flame.style.opacity = "0";
            });
            
            instruction.classList.remove("show-item");
            blowBtn.classList.remove("show-item");
            
            setTimeout(() => {
                document.body.classList.remove("dark-mode");
                fireworksText.classList.add("show-item");
                
                if (typeof confetti !== "undefined") {
                    let duration = 3 * 1000;
                    let animationEnd = Date.now() + duration;
                    let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
                    let interval = setInterval(function() {
                        let timeLeft = animationEnd - Date.now();
                        if (timeLeft <= 0) return clearInterval(interval);
                        let particleCount = 50 * (timeLeft / duration);
                        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
                    }, 250);
                }
                
                setTimeout(() => {
                    page2.classList.remove("active");
                    page3.classList.add("active");
                }, 4000);
            }, 1000);
        }
    });
    // === CODE CHO TRANG 3: MESSAGE VÀ GIFT ===
    const messageOpt = document.getElementById("message-opt");
    const messageModal = document.getElementById("message-modal");
    const closeMsg = document.getElementById("close-msg");

    const giftOpt = document.getElementById("gift-opt");
    const giftModal = document.getElementById("gift-modal");
    const closeGift = document.getElementById("close-gift");
    
    const wheel = document.getElementById("wheel");
    const giftResultBox = document.getElementById("gift-result-box");
    const resultImg = document.getElementById("result-img");
    const giftResult = document.getElementById("gift-result");

    messageOpt.addEventListener("click", () => {
        messageModal.classList.remove("hide-item");
        messageModal.classList.add("show-item");
    });
    closeMsg.addEventListener("click", () => {
        messageModal.classList.remove("show-item");
        messageModal.classList.add("hide-item");
    });

    giftOpt.addEventListener("click", () => {
        giftModal.classList.remove("hide-item");
        giftModal.classList.add("show-item");
    });
    closeGift.addEventListener("click", () => {
        giftModal.classList.remove("show-item");
        giftModal.classList.add("hide-item");
    });

    // 3. Mảng 4 phần thưởng
    const prizes = [
        { text: "🍰 🍰 🍰!", img: "assets/quatang1.png" }, // Index 0 (Ô Đỏ hồng - G1)
        { text: "Móc khóa Gary!", img: "assets/quatang2.png" }, // Index 1 (Ô Vàng - G2)
        { text: "Bookmark!", img: "assets/quatang3.png" }, // Index 2 (Ô Xanh ngọc - G3)
        { text: "Secret ?", img: null } // Index 3 (Ô Tím - G4)
    ];

    let currentRotation = 0;
    let hasSpun = false; 

    // 4. Click quay (Fix toán học)
    wheel.addEventListener("click", () => {
        if (hasSpun === true) return; 
        
        hasSpun = true; 
        wheel.style.cursor = "default"; 
        giftResultBox.classList.remove("show-item");
        giftResultBox.classList.add("hide-item");

        const spins = 6; 
        const randomDegree = Math.floor(Math.random() * 360);
        currentRotation += (spins * 360) + randomDegree;
        
        wheel.style.transform = `rotate(${currentRotation}deg)`;

        setTimeout(() => {
            const actualDegree = currentRotation % 360;
            
            // Tìm góc tương đối của kim (kim đang ở 90 độ)
            const relativePointerAngle = (90 - actualDegree + 360) % 360;
            
            // Chia cho 90 độ vì mỗi ô chiếm 90 độ (bắt đầu vẽ từ 45 độ)
            const prizeIndex = Math.floor(((relativePointerAngle - 45 + 360) % 360) / 90);
            
            const result = prizes[prizeIndex];

            // Ẩn/Hiện ảnh tùy loại quà
            if (result.img !== null) {
                resultImg.src = result.img;
                resultImg.style.display = "block";
            } else {
                resultImg.style.display = "none";
            }
            
            giftResult.innerText = result.text;
            
            giftResultBox.classList.remove("hide-item");
            giftResultBox.classList.add("show-item");
            
        }, 5000); 
    });
});