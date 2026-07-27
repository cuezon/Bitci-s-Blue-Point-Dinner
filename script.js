const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  const button = card.querySelector('.view-btn');
  if (!button) return;

  let details = card.querySelector('.card-details');
  if (!details) {
    details = document.createElement('div');
    details.className = 'card-details';
    details.textContent = card.dataset.description || 'No description available.';
    card.appendChild(details);
  }

  button.addEventListener('click', () => {
    const shouldExpand = !card.classList.contains('is-expanded');

    cards.forEach((otherCard) => {
      otherCard.classList.remove('is-expanded');
      const otherButton = otherCard.querySelector('.view-btn');
      if (otherButton) otherButton.textContent = 'View';
    });

    if (shouldExpand) {
      card.classList.add('is-expanded');
      button.textContent = 'Hide';
    } else {
      card.classList.remove('is-expanded');
      button.textContent = 'View';
    }
  });
});
