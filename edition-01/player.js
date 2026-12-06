for (const button of document.querySelectorAll('button[data-video]')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const slot = button.closest('.card-body, .case-top > div').querySelector('.player-slot');
    if (slot.firstChild) return;
    const frame = document.createElement('iframe');
    frame.title = 'Video: ' + button.dataset.title;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(button.dataset.video);
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    slot.append(frame);
    frame.focus();
    button.hidden = true;
  });
}
