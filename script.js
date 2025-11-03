const inputs = document.querySelectorAll('.controls input');
console.log(inputs);

function handleUpdate() {
  const suffix = this.dataset.sizing || '';

  document.documentElement.style.setProperty(
    `--${this.name}`,
    this.value + suffix
  );
}
inputs.forEach((input) => input.addEventListener('change', handleUpdate));
inputs.forEach((input) => input.addEventListener('mousemove', handleUpdate));

const image = document.querySelector('img');
const imgNumber = document.querySelector('.imgChngBtn');

let currentImageIndex = 1;
const totalImages = 4;

function imageToggle() {
  imgNumber.innerText = `${currentImageIndex}`;

  currentImageIndex++;

  if (currentImageIndex > totalImages) {
    currentImageIndex = 1;
  }
  image.src = `./picture/${currentImageIndex}.jpg`;
}
