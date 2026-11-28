const modal = document.getElementById('subscribe-modal');
const closeBtn = modal.querySelector('.modal__close');
const COOKIE_NAME = 'subscribe-modal-closed';

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        return parts.pop().split(';').shift();
    }
    return undefined;
}

function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

if (!getCookie(COOKIE_NAME)) {
    modal.classList.add('modal_active');
}

closeBtn.addEventListener('click', () => {
    modal.classList.remove('modal_active');
    setCookie(COOKIE_NAME, 'true', 365);
});