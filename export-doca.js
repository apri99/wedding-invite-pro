function exportToWord() {
  const doc = new docx.Document();
  const bride = document.getElementById('brideName').value;
  const groom = document.getElementById('groomName').value;
  const date = document.getElementById('weddingDate').value;
  const location = document.getElementById('location').value;
  const message = document.getElementById('message').value;

  doc.addSection({
    children: [
      new docx.Paragraph(`Undangan Pernikahan`),
      new docx.Paragraph(`${bride} & ${groom}`),
      new docx.Paragraph(`Tanggal: ${date}`),
      new docx.Paragraph(`Lokasi: ${location}`),
      new docx.Paragraph(`Pesan: ${message}`)
    ]
  });

  docx.Packer.toBlob(doc).then(blob => saveAs(blob, 'undangan.docx'));
}
