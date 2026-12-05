const photoDialog = document.querySelector<HTMLDialogElement>('#photo-dialog')!;
const photo = photoDialog.querySelector('img')!;
const previous = photoDialog.querySelector<HTMLButtonElement>('[data-prev]')!;
const next = photoDialog.querySelector<HTMLButtonElement>('[data-next]')!;
const count = photoDialog.querySelector('[data-photo-count]')!;
let items: HTMLAnchorElement[] = [];
let index = 0;

function displayPhoto(position: number) {
  index = (position + items.length) % items.length;
  const item = items[index];
  photo.src = item.href;
  photo.alt = item.dataset.photoAlt ?? '';
  count.textContent = `${photo.alt} · ${index + 1} of ${items.length}`;
  previous.hidden = next.hidden = items.length < 2;
}

document.querySelectorAll<HTMLAnchorElement>('[data-photo-alt]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const group = link.closest('[data-photo-group]');
    items = Array.from(group?.querySelectorAll<HTMLAnchorElement>('[data-photo-alt]') ?? [link])
      .filter(item => !item.closest('[hidden]') && !item.hasAttribute('data-duplicate-photo'));
    displayPhoto(items.findIndex(item => item.href === link.href));
    photoDialog.showModal();
  });
});

previous.addEventListener('click', () => displayPhoto(index - 1));
next.addEventListener('click', () => displayPhoto(index + 1));
photoDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') displayPhoto(index - 1);
  if (event.key === 'ArrowRight') displayPhoto(index + 1);
});

const videoDialog = document.querySelector<HTMLDialogElement>('#video-dialog')!;
const video = videoDialog.querySelector('video')!;
const videoTitle = videoDialog.querySelector('#video-title')!;
const videoDescription = videoDialog.querySelector('#video-description')!;

document.querySelectorAll<HTMLAnchorElement>('[data-video-title]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    videoTitle.textContent = link.dataset.videoTitle ?? 'Product video';
    videoDescription.textContent = link.dataset.videoDescription ?? '';
    videoDialog.classList.toggle('media-dialog--wide', link.hasAttribute('data-video-wide'));
    video.poster = link.dataset.videoPoster ?? '';
    video.src = link.href;
    videoDialog.showModal();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
  });
});

videoDialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.removeAttribute('poster');
  video.load();
});
