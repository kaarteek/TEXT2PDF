
document.getElementById('download').addEventListener('click', () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: document.getElementById('orientation').value.toLowerCase(),
    unit: 'pt',
    format: document.getElementById('pageSize').value
  });

  const text = document.getElementById('editor').value;

  const sizeChoice = document.getElementById('size').value;
  const fontSize = sizeChoice === 'Small' ? 10 : sizeChoice === 'Medium' ? 14 : 18;

  const fontChoice = document.getElementById('font').value;
  let pdfFont;
  switch (fontChoice) {
    case 'Serif':
    case 'Georgia':
      pdfFont = 'times';
      break;
    case 'Monospace':
    case 'Courier Prime':
      pdfFont = 'courier';
      break;
    default:
      pdfFont = 'helvetica';
  }

  doc.setFont(pdfFont);
  doc.setFontSize(fontSize);


  doc.text(text, 40, 60);

  // Save file
  doc.save(`${document.getElementById('filename').value}.pdf`);
});


document.getElementById('theme').addEventListener('change', (e) => {
  const theme = e.target.value;
  const root = document.documentElement;

  switch(theme) {
    case 'blue':
      root.style.setProperty('--accent-blue', '#3498db');
      root.style.setProperty('--accent-green', '#3498db');
      break;
    case 'green':
      root.style.setProperty('--accent-green', '#2ecc71');
      break;
    case 'pink':
      root.style.setProperty('--accent-pink', '#e91e63');
      break;
    case 'orange':
      root.style.setProperty('--accent-orange', '#f39c12');
      root.style.setProperty('--accent-green', '#f39c12');
      break;
    case 'light':
      root.style.setProperty('--bg-dark', '#f5f5f5');
      root.style.setProperty('--text-light', '#000');
      break;
  }
});