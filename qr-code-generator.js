const qr_code = document.querySelector(".qrcode");
const input = document.querySelector("input");
const qrcode = new QRCode(qr_code);

qrcode.makeCode("Why did you click me?");
function generateQr() {
    if(input.value === "" || input.value === " ") {
        alert("Value must not be blank");
    }else {
        qrcode.makeCode(input.value)
    }
}