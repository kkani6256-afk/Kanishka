function buyNow(product) {
  alert("You have successfully ordered : " + product);
}

function previewImage(event, elementId, inputElement) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.getElementById(elementId);
      img.src = e.target.result;
      img.style.display = "block"; // show the image
      inputElement.style.display = "none"; // hide upload button + file name
    };
    reader.readAsDataURL(file);
  }
}
