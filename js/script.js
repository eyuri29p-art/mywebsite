// 写真をクリックすると拡大表示する
const dialog = document.createElement('dialog');
dialog.innerHTML = '<button aria-label="閉じる">×</button><img alt=""><p></p>';
document.body.append(dialog);

const closeButton = dialog.querySelector('button');
const largeImage = dialog.querySelector('img');
const caption = dialog.querySelector('p');

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const photos = document.querySelectorAll('.story img');
photos.forEach(photo => {
  photo.tabIndex = 0;
  photo.setAttribute('role', 'button');

  function showPhoto() {
    largeImage.src = photo.src;
    largeImage.alt = photo.alt;
    caption.textContent = photo.alt;
    dialog.showModal();
  }

  photo.addEventListener('click', showPhoto);
  photo.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showPhoto();
    }
  });
});
