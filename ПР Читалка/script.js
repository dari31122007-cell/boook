document.addEventListener('DOMContentLoaded', () => {

    const textBlocks = document.querySelectorAll('.text'); 
    const readerArea = document.querySelector('.content__wrap');
    const fontSelect     = document.getElementById('fontSelect');
    const fontSizeInput  = document.getElementById('fontSize');
    const fontColorInput = document.getElementById('fontColor');
    const lineHeightInput= document.getElementById('lineHeight');
    const bgRadios       = document.querySelectorAll('input[name="font-color"]');

    const loginBtn   = document.getElementById('loginBtn');
    const popup      = document.getElementById('popup');
    const popupClose = document.getElementById('popupClose');

fontSelect.addEventListener('change', (e) => {
    const [fontFamily, fontWeight] = e.target.value.split(':');
    textBlocks.forEach(t => {
        t.style.fontFamily = fontFamily;
        t.style.fontWeight = fontWeight;
    });
});

    fontSizeInput.addEventListener('input', (e) => {
        textBlocks.forEach(t => t.style.fontSize = e.target.value + 'px');
    });

    fontColorInput.addEventListener('input', (e) => {
        textBlocks.forEach(t => t.style.color = e.target.value);
    });

    lineHeightInput.addEventListener('input', (e) => {
        textBlocks.forEach(t => t.style.lineHeight = e.target.value + '%');
    });

    bgRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            readerArea.style.backgroundColor = e.target.value; 
        });
    });

    function togglePopup() {
        popup.classList.toggle('is-open');
    }
    loginBtn.addEventListener('click', togglePopup);
    popupClose.addEventListener('click', togglePopup);
});