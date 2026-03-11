  const story = [
            { id: 1, name: "Kẻ lang bạt", text: "Làn gió nào... đưa cậu đến nơi này?" },
            { id: 2, name: "Bạn", text: "Tôi đến đây theo chỉ dẫn của số phận. Với tôi, nó là cơn gió dẫn đường." },
            { id: 1, name: "Kẻ lang bạt", text: "Số phận sao? Một khái niệm thú vị... Nhưng khoan đã, ta đã gặp nhau bao giờ chưa nhỉ?" },
            { id: 1, name: "Kẻ lang bạt", text: "Trí nhớ của ta vốn chẳng tốt cho lắm. Nó giống như một thư viện vốn đã lộn xộn bị cơn bão thổi tung vậy." },
            { id: 2, name: "Bạn", text: "Có thể là rồi... hoặc là chưa? Tôi cũng chẳng rõ nữa. Cảm giác này thật lạ lẫm." },
            { id: 1, name: "Kẻ lang bạt", text: "Vậy à? Thôi được rồi, dù là người cũ hay khách mới, để ta tự giới thiệu lại một chút..." },
            { id: 1, name: "Kẻ lang bạt", text: "Ta có nhiều cái tên. Ở phương Tây, ta được gọi là Menelya hay Umbarya. Đến phương Bắc, họ gọi ta là 天. Khi đặt chân xuống miền Nam, người ta lại gọi ta là Thiên." },
            { id: 1, name: "Kẻ lang bạt", text: "Riêng vùng đất Đông, ta chưa từng bén mảng tới. Nhưng suy cho cùng, tên gọi cũng chỉ là lớp áo khoác. Mọi cái tên của ta... đều mang chung một ý nghĩa mà thôi." },
            { id: 2, name: "Bạn", text: "Chung một ý nghĩa... là 'Trời' sao?" },
            { id: 1, name: "Kẻ lang bạt", text: "Cậu hiểu nhanh đấy. Vậy thì, thay vì tò mò về ta, hãy để ta kể cho cậu nghe về những nơi ta đã đi qua." },
            { id: 1, name: "Kẻ lang bạt", text: "Nhận lấy... đây là những mảnh ký ức ta góp nhặt được." }
        ];

let currentStep = 0;
let isTyping = false;
let typeInterval;
const dialogueText = document.getElementById("dialogue-text");
const speakerName = document.getElementById("speaker-name");
const characterImg = document.getElementById("character");

function showLine() {
    let line = story[currentStep];
    speakerName.style.color = (line.id === 1) ? "#ffb000" : "#00e1ff";
    speakerName.innerHTML = line.name;
    dialogueText.innerHTML = "";
    isTyping = true;
    
    // HIỆU ỨNG NẢY LÊN cho Kẻ lang bạt
    if (line.id === 1) {
        characterImg.classList.remove("talk-bump");
        void characterImg.offsetWidth; // Mẹo ép trình duyệt tải lại CSS để animation chạy lại
        characterImg.classList.add("talk-bump");
    }

    let charIndex = 0;
    typeInterval = setInterval(() => {
        if (charIndex < line.text.length) {
            dialogueText.innerHTML += line.text.charAt(charIndex++);
            // Tự động cuộn xuống dòng mới nhất nếu chữ quá dài
            dialogueText.scrollTop = dialogueText.scrollHeight;
        } else {
            clearInterval(typeInterval);
            isTyping = false;
        }
    }, 40); // Tốc độ chạy chữ
}

document.getElementById("click-overlay").addEventListener("click", () => {
    // CHỨC NĂNG 1: BẤM ĐỂ HIỆN NHANH CHỮ
    if (isTyping) {
        clearInterval(typeInterval);
        dialogueText.innerHTML = story[currentStep].text; // Hiện full câu
        dialogueText.scrollTop = dialogueText.scrollHeight; // Cuộn xuống đáy
        isTyping = false;
        return; // Chặn lại ở đây, bắt người dùng bấm lần nữa mới qua câu tiếp theo
    }
    
    // CHỨC NĂNG 2: CHUYỂN CÂU HOẶC KẾT THÚC
    if (++currentStep < story.length) {
        showLine();
    } else {
        // Đã hết truyện
        document.getElementById("click-overlay").style.display = "none";
        document.getElementById("dialogue-box").style.display = "none";
        
        // ĐỔI ẢNH CẦM GIẤY (Đảm bảo bạn có file ảnh này trên GitHub)
        characterImg.src = "pixil-frame-0.png"; 
        
        // Hiện hộp thông báo viền vàng
        document.getElementById("final-msg").style.display = "block";
    }
});

window.onload = showLine;