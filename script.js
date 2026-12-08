function initializePage() {
  // Create the page content.
  const container = document.createElement('main');
  const heading = document.createElement('h1');
  const message = document.createElement('p');
  const changeButton = document.createElement('button');
  const inputLabel = document.createElement('label');
  const ideaInput = document.createElement('input');
  const hint = document.createElement('p');
  const ideaForm = document.createElement('form');
  const addButton = document.createElement('button');
  const ideaList = document.createElement('ul');
  const listStatus = document.createElement('p');

  heading.textContent = 'Little Sparks';
  message.textContent = 'Click below for a little inspiration.';
  message.setAttribute('aria-live', 'polite');

  changeButton.textContent = 'Give me inspiration';
  changeButton.type = 'button';

  inputLabel.textContent = 'Your idea: ';
  inputLabel.htmlFor = 'idea-input';

  ideaInput.id = 'idea-input';
  ideaInput.type = 'text';
  ideaInput.placeholder = 'Type an idea…';
  ideaInput.maxLength = 150;
  ideaInput.required = true;
  ideaInput.setAttribute('aria-describedby', 'input-hint');

  hint.id = 'input-hint';
  hint.textContent = 'The field turns green as you type.';

  addButton.textContent = 'Add idea';
  addButton.type = 'submit';

  listStatus.textContent = '0 ideas collected';
  listStatus.setAttribute('role', 'status');

  // Apply initial styles using JavaScript.
  Object.assign(container.style, {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '24px',
    fontFamily: 'system-ui, sans-serif',
    lineHeight: '1.6',
    color: '#253b32'
  });

  Object.assign(ideaInput.style, {
    padding: '10px',
    margin: '8px',
    maxWidth: '100%',
    boxSizing: 'border-box',
    border: '2px solid #aab5ac',
    borderRadius: '6px',
    backgroundColor: '#ffffff'
  });

  ideaForm.appendChild(inputLabel);
  ideaForm.appendChild(ideaInput);
  ideaForm.appendChild(addButton);
  ideaForm.appendChild(hint);

  container.appendChild(heading);
  container.appendChild(message);
  container.appendChild(changeButton);
  container.appendChild(ideaForm);
  container.appendChild(ideaList);
  container.appendChild(listStatus);
  document.body.appendChild(container);

  // 1. A click visibly changes the page's text.
  const messages = [
    'Every great idea begins with a small spark.',
    'Create something that makes you smile.',
    'Let your imagination open a new door.'
  ];
  let messageIndex = 0;

  changeButton.addEventListener('click', () => {
    message.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
  });

  // 2. Input changes CSS styles in real time.
  ideaInput.addEventListener('input', () => {
    const hasText = ideaInput.value.length > 0;

    ideaInput.style.backgroundColor = hasText ? '#e4f5e7' : '#ffffff';
    ideaInput.style.borderColor = hasText ? '#387a46' : '#aab5ac';
    ideaInput.setCustomValidity('');
  });

  function updateListStatus() {
    const count = ideaList.children.length;
    listStatus.textContent =
      `${count} ${count === 1 ? 'idea' : 'ideas'} collected`;
  }

  // 3. Add list items using createElement and appendChild.
  ideaForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const ideaText = ideaInput.value.trim();

    if (!ideaText) {
      ideaInput.setCustomValidity('Please enter an idea, not just spaces.');
      ideaInput.reportValidity();
      return;
    }

    const listItem = document.createElement('li');
    const ideaLabel = document.createElement('span');
    const removeButton = document.createElement('button');

    ideaLabel.textContent = ideaText;
    removeButton.textContent = 'Remove';
    removeButton.type = 'button';
    removeButton.style.marginLeft = '12px';
    removeButton.setAttribute('aria-label', `Remove idea: ${ideaText}`);
    listItem.style.marginBottom = '12px';

    // Bonus: remove an item.
    removeButton.addEventListener('click', () => {
      listItem.remove();
      updateListStatus();
      ideaInput.focus();
    });

    listItem.appendChild(ideaLabel);
    listItem.appendChild(removeButton);
    ideaList.appendChild(listItem);

    ideaInput.value = '';
    ideaInput.style.backgroundColor = '#ffffff';
    ideaInput.style.borderColor = '#aab5ac';

    updateListStatus();
    ideaInput.focus();
  });
}

// Works whether the script loads before or after the page content.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePage, { once: true });
} else {
  initializePage();
}
