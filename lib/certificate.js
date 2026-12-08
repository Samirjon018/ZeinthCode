export function drawCertificate(canvas, { name, langName, count, date }) {
  const W = 1600;
  const H = 1130;
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d");

  // Fon
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#020617");
  bg.addColorStop(1, "#064e3b");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // Ramkalar
  c.strokeStyle = "#10b981";
  c.lineWidth = 6;
  c.strokeRect(40, 40, W - 80, H - 80);
  c.strokeStyle = "rgba(16, 185, 129, 0.35)";
  c.lineWidth = 2;
  c.strokeRect(64, 64, W - 128, H - 128);

  c.textAlign = "center";

  // Logotip va sarlavha
  c.fillStyle = "#34d399";
  c.font = "bold 46px monospace";
  c.fillText("</> Zeinth Code", W / 2, 190);

  c.fillStyle = "#f8fafc";
  c.font = "bold 110px Georgia, serif";
  c.fillText("SERTIFIKAT", W / 2, 360);

  c.fillStyle = "#94a3b8";
  c.font = "36px Arial, sans-serif";
  c.fillText("Ushbu sertifikat quyidagi o'quvchiga beriladi", W / 2, 460);

  // Ism (sig'maguncha kichraytiriladi)
  let size = 110;
  c.fillStyle = "#ffffff";
  do {
    c.font = `bold ${size}px Georgia, serif`;
    size -= 4;
  } while (c.measureText(name).width > W - 320 && size > 30);
  c.fillText(name, W / 2, 610);

  c.strokeStyle = "#10b981";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(380, 650);
  c.lineTo(W - 380, 650);
  c.stroke();

  // Matn
  c.fillStyle = "#cbd5e1";
  c.font = "38px Arial, sans-serif";
  c.fillText(`${langName} bo'yicha ${count} ta darsning barchasini`, W / 2, 740);
  c.fillText("muvaffaqiyatli tugatgani uchun", W / 2, 795);

  // Muhr
  c.fillStyle = "#10b981";
  c.beginPath();
  c.arc(W / 2, 930, 70, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#022c22";
  c.font = "bold 44px monospace";
  c.textBaseline = "middle";
  c.fillText("ZC", W / 2, 932);
  c.textBaseline = "alphabetic";

  // Sana va sayt
  c.fillStyle = "#94a3b8";
  c.font = "32px Arial, sans-serif";
  c.textAlign = "left";
  c.fillText(`Sana: ${date}`, 170, 950);
  c.textAlign = "right";
  c.fillText("zeinth-code.vercel.app", W - 170, 950);
}