const canvas = document.getElementById("qrCanvas");
const ctx = canvas.getContext("2d");
const logoInput = document.getElementById("logoInput");
const logoPreview = document.getElementById("logoPreview");

logoInput.addEventListener("change", () => {
  const file = logoInput.files[0];
  if (!file) {
    logoPreview.style.display = "none";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    logoPreview.src = reader.result;
    logoPreview.style.display = "block";
  };
  reader.readAsDataURL(file);
});

function generateQR() {
  const text = document.getElementById("qrText").value.trim();
  const logoFile = logoInput.files[0];

  if (!text) {
    alert("Please enter text or URL");
    return;
  }


  ctx.clearRect(0, 0, canvas.width, canvas.height);

  QRCode.toCanvas(
    canvas,
    text,
    {
      width: 300,
      margin: 2,
      errorCorrectionLevel: "H",
    },
    (error) => {
      if (error) {
        console.error(error);
        return;
      }

    
      if (!logoFile) {
        showDownload();
        return;
      }

   
      const img = new Image();
      img.src = URL.createObjectURL(logoFile);

      img.onload = () => {
        const qrSize = canvas.width;
        const logoSize = qrSize * 0.30; 
        const center = qrSize / 2;

        ctx.save();
        ctx.beginPath();
        ctx.arc(center, center, logoSize / 2 + 8, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(center, center, logoSize / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(
          img,
          center - logoSize / 2,
          center - logoSize / 2,
          logoSize,
          logoSize
        );
        ctx.restore();

        showDownload();
      };
    }
  );
}

function showDownload() {
  const btn = document.getElementById("downloadBtn");
  btn.href = canvas.toDataURL("image/png");
  btn.style.display = "inline-block";
}
