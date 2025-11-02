const dropzone = document.getElementById('photoDrop');
dropzone.addEventListener('dragover', e => e.preventDefault());
dropzone.addEventListener('drop', e => {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    dropzone.innerHTML = `<img src="${reader.result}" alt="Foto Mempelai" style="max-width:100%"/>`;
  };
  reader.readAsDataURL(file);
});
