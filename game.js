const levels = [
    {
        name: "TIGER",
        image: "https://lh3.googleusercontent.com/aida/AP1WRLvqv4ndPbR3t47NOQySyen-IIrItGjwm48G-fbcvhWtP1ZMako-kjEgpU8emARg35UXgcS2EBIfgGi9P3qxvDpLh13IW0lY_tsCTNJfk_fVw-v8S-Y2bTWr6_Xc2ZWCA74ff2bbNSrKe5FasavpmfqeMxeZpxIKK8rsaB79McvGzOdsa1oR1FWnr6zmh4N5zwTh4orO2Sy9cU5qykJjdPEftDqd1S6U4p4gm6OOssZO4gZTPz03Lxk16t73",
        bg: "https://lh3.googleusercontent.com/aida/AP1WRLuRi-a_atNRSoMfAUCpBKl1rpXT3oIINOjc_vhJx7TpW85TSVK73eNwgRL-ja1G9AuA5lO2GqihDQrJ-kHNzMeGxKVxsCRArj5Mf-04q70Uz9-HBmBqY5Glza8f03lEMfk3UsOfwvaLRgSPNnKiR78SvA-cX_d85NyAbjCfFwIHtk2c16YzaRDyrtjwPNnDOIMsP0hWCtMRZnZg92DWIdWgLckvYQNVaF5cMO-zBLTMUnLSyxr8danSE5XK",
        prompt: "Observe the details carefully. What predator is this?"
    },
    {
        name: "CROCODILE",
        image: "https://lh3.googleusercontent.com/aida/AP1WRLtr6jGj8FYYsNYFDnXezVLbtTTX-HVxVzmxIADDCduAE4ghyh-4xeJnKi6fHC2-5W4R1GtUgeSBGFv4xFRKyU0OhDXMnnlr5WIWYwEUR1VjZV2tD82fefi3MA1VAYaazvedhoEoJ8WfMkH4c3iyAgJ53R7Eq4xA1upwm2ez85zoR4ps8VE3RkhRNKehJxgpx0BYQ35mkVPmkdE9p-obagGfRfgNsjLB0t5mqB79wLaPTVQnZVW5ixO5Y65m",
        bg: "https://lh3.googleusercontent.com/aida/AP1WRLucqPUYa16hJQoT1D-ajU3lzCcyYLmthvDTF6unlfV6ogp2Opz6nfis4S_51qStx2eF4jKIwarDMb2IGQHhAnrBsQBgXOZzPygf6K9gblW-OQN91Mivb8NwT3AFkCKyDO7jMdjOGxv-UyfwZI0K2grhDLAUr_XsaykqJLmJgRQSMdxEnTS0x71pOkupvEcNigGrXErHPA8oRk3o7jVbZ8FDRZLeccWpbyJTjX1Q2k8_iriO_MLabqKf2WI",
        prompt: "Notice the scales and camouflage. Which reptile lurks here?"
    },
    {
        name: "GIRAFFE",
        image: "https://lh3.googleusercontent.com/aida/AP1WRLsqiFnWt0gq8ohL4RkhtNj1rXDct3u5o0ejUw2x0jYZsx9gYsxxzGzZj4PF8_Bn6XWjHy7plmisQ2e6efOj9My8PT3opKKqAzLuSH_4KZWWEIvcNOYp1W-h1l5Q5XsgQXB3iA_pE_vuR1XdbQyat4N_p9yegve9_r1y6-VZwqYc2ErKsFInoIXVTUuxE5taCHxp7cuYlPSx-giF4PiZIgGZ9rOBp8OIoQyk8EP29FVc8R8wMuNf0QUd3IY",
        bg: "https://lh3.googleusercontent.com/aida/AP1WRLtKwzTUJwwIaH-1RgVrysfvUzDL3MXS5MDFLbUS7ll0fb-gL-qMBMko1rshoD5f2rDvwoRttWCjQ8e7GxNGrQWzslfdQim9LqeRN4mXwBg3lhX8MekAiWLK7_ad2kR6djLQ_11vXGcMMYjFcDMzrlWjEGw5lFyXHF4-SFobzZCzLLdCzI-nARDWIZ5H2Dn5SLH3syIrPw8AZxGlHS1bvANTwxs0bEPd3liNUykj3KZK4pR8KNajbES_cSXG",
        prompt: "Look at the pattern and altitude. Which giant is this?"
    },
    {
        name: "PENGUIN",
        image: "https://lh3.googleusercontent.com/aida/AP1WRLsNYrN1WG1ZyTE1sBbgHCa9dqYVzQkPDhSvguM_2qUb5Brffy08GX__GfHRI-2Dpl_Ill2FYxUGB2NjTpkZDp21wCXituvWTPQ74sZ_t8D_dCnSBEFLK9gL4TpIK2b_LcDreCJdfV022IxcOUQU-TBWws5kYv2GvXnvjM3UL_G8rDtye2Fy85R1l8KA_9I7BYH8dkacAbc1kGVZZI6D1VywlRSe1JS-3Z12ZWKbnpVoQZYLQ96s9kRuavwG",
        bg: "https://lh3.googleusercontent.com/aida/AP1WRLtbsItHcdOFO3RLQqSsjwNXSAazHGI_6lltk0y8eFXl_pIgut2T0W1iGGFmY5P2bCqtDpR2Xkz_vdm1BeqKMbGPKpSRbwoNef0tuIOgmQR2NbEdbcWYBBxsA_MSW2p81Q4PhDpWraD1J8kQ1H3AbQ_HBnzzCeo3k7hh0ZOmwOik-Ga0FhBRjTE0MgxGPlYj8FO5IjYoi7aoxJGUcnvszZOZcUO-05ePxfUajjxjHL44BpQLLO3bcNyMiBt9",
        prompt: "Braving the cold in a tuxedo. Who is this?"
    },
    {
        name: "DOLPHIN",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbwzRG9kmjIT1Q3ve3MMmkO3p_Je7Va9ByGaG2S8_b-op8xkZHvmw8gzTfVk7ekw01nn3vRM6iskhALgFIjWppw-L575dG1mfXVKStrGg-gdhVvI6SxK4Ah7FyweKpB08xDG-CPHxMVF2Xwyvmco0_zgBb0MfQZ04dxGJRDK6LEyPWuqO7qbdzLgcGSXMWjpUTlxa3oWHLFMCHXsJZI_Xe6vavCNERe2RdGj_ehB2BcPVTozr9PC7mPYNYWpKcjuqBBRs3WMcRS6Fu",
        bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtj_XeibKuYR_Qjw9E7I1dxQPoltfQaFgitJpEC3I0zUBiSt1Z8bQ-KP3Kuv22DIVSPYlBIG4ePMXM3LaSZkuWvSx2g7Wfmn5eBfdgaOKZ-TwknFBHrVQsHylQa5gR32Pnh0P3dKVNL0LDFVTm7llrN8PGVRuhjIszDcA5647D9TeeDrrMEdd3212TnyRblpTzjEjBGzSaVQ9sIHuCISR9BBSkKnGfea0tTZMpv40gWJQhXmA9rCYUoL52ul3OXkKXC9xgu-oPlsd6",
        prompt: "Playful and highly intelligent. Who is leaping through the waves?"
    },
    {
        name: "SHARK",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvhAO9k7svlwX8fBGhGlrNa6VPcGGMwUSMo412mcGY7A8HHwz3H5F9No0E8px0vzf3ThL5BTV_tolOx0TRU0MLCyyzrIUbJaNmPahpHPl1VmTrMlvWb9D_lq3R5EiSyvsXqI8UgkYhqPH2mTmVsP8qUsLumL2319NlmOn5YKJ0azMS5xucelyI-2W2oYOSeMLsboH82DK1cnZT1kyidoic6lT2dZJAsRSSV9L4b_hjnz7LN7ll2rVENlzOZEuqGx475onqDpRRb6vc",
        bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtj_XeibKuYR_Qjw9E7I1dxQPoltfQaFgitJpEC3I0zUBiSt1Z8bQ-KP3Kuv22DIVSPYlBIG4ePMXM3LaSZkuWvSx2g7Wfmn5eBfdgaOKZ-TwknFBHrVQsHylQa5gR32Pnh0P3dKVNL0LDFVTm7llrN8PGVRuhjIszDcA5647D9TeeDrrMEdd3212TnyRblpTzjEjBGzSaVQ9sIHuCISR9BBSkKnGfea0tTZMpv40gWJQhXmA9rCYUoL52ul3OXkKXC9xgu-oPlsd6",
        prompt: "A powerful apex predator of the deep. Name it."
    },
    {
        name: "RACCOON",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuxvrFgQqsAHRhNzBXvqlLxzHyfLhfkXTpO1yG7W4iRY8v7ZdmjKXum1gx1xfhxycSL819cem3NHicRAu5-b_69AGg0YNMRTLEGEd90X__vM4rqPat3nLauvd9adyy1RnE7pi-GYUwY2wWWpAM1TOh915ywemmXAD9pruLpUf9a000oI5CsV24EUSN3ThnL6auUiKHqH6peSKEYWKkkeL04agr-8R5KhHW5j_bkXsKprZH9nMHt0_04valq4osLqwf0lJaGBGYBT50",
        bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCX1SVRI07wDAyyq0102x4D8VO_OJS8dbl75ytjIJIf4ZwBwA4bgxgv_syJy_KzCSHknVgFSH3l5K6-kuNoqmgF12fAHdU1TviYPlDesI7t6HfBgiFw12HLXwA1iB80tL-fwpeR7-pUWsWJSjRKgswQajzeA6cmqC1z-5WfEGPzUEr-q5j0Y8IrvUUFop5Ew-w8um4VNitSPhMo87BwD3HFA6TRKM5dlqLBmUxyNLS2Lm36SOhFeJpmIpdKm5YhcKaZmlgku1JQ-gBV",
        prompt: "Masked and mischievous. Which forest dweller is this?"
    },
    {
        name: "SQUIRREL",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMFGYXvYf74ULoeZcx8pNiLncHQw5DR6XshxuErzVUIDsyHsIWKkXigvDeeH09vK3uydKib5JQdQ31rumN5Ll37GKb47xaH1mmbkkeFcR0JqfGJjqzkqZ7OAp3TuNbkUTfxfn8pYyRtmrtYAvvA83W3ZSNMuOm5nsV_LzMZXSAmJmlMHGx7HIwVlc-Lq8t4ayOGkj2YwxmlqwUXsz8oLOqbBqZyMUeVFLLvDt-YbfPisWX83Xi70X77tdewTsDCoV1n7zddgiPI3LA",
        bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCX1SVRI07wDAyyq0102x4D8VO_OJS8dbl75ytjIJIf4ZwBwA4bgxgv_syJy_KzCSHknVgFSH3l5K6-kuNoqmgF12fAHdU1TviYPlDesI7t6HfBgiFw12HLXwA1iB80tL-fwpeR7-pUWsWJSjRKgswQajzeA6cmqC1z-5WfEGPzUEr-q5j0Y8IrvUUFop5Ew-w8um4VNitSPhMo87BwD3HFA6TRKM5dlqLBmUxyNLS2Lm36SOhFeJpmIpdKm5YhcKaZmlgku1JQ-gBV",
        prompt: "Always hunting for the next acorn. What is this agile climber?"
    },
    {
        name: "WHALE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBv8RFeq-lcNw5KwBPsUELUJhPP-60Gvq2kp57zPsVR9iVt3TVw-8R_msdkfYYnFlNjvIrOZHjlPBJiJkX0lQ-8PuL92fKVb6eCRHCgltohaMGYF6bnRZJBcnB0LSuRH-oEWd8FZLA-9EiN0jZe3O91DM_32WAWZKBP-GZd7dOvA8LMhkpPxR01Z3AjEzV5MpA5Obi4URU1BllWIYyE0OnTiEoRfr0TQU6x4kfln8AUC_0U8R2_u3gxvkgfPNKyYTRq-bNLu0F9rbSa",
        bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtj_XeibKuYR_Qjw9E7I1dxQPoltfQaFgitJpEC3I0zUBiSt1Z8bQ-KP3Kuv22DIVSPYlBIG4ePMXM3LaSZkuWvSx2g7Wfmn5eBfdgaOKZ-TwknFBHrVQsHylQa5gR32Pnh0P3dKVNL0LDFVTm7llrN8PGVRuhjIszDcA5647D9TeeDrrMEdd3212TnyRblpTzjEjBGzSaVQ9sIHuCISR9BBSkKnGfea0tTZMpv40gWJQhXmA9rCYUoL52ul3OXkKXC9xgu-oPlsd6",
        prompt: "The largest creature to ever live. Which gentle giant is this?"
    }
];

let currentLevelIndex = 0;
let currentGuess = [];
let currentIndex = 0;
let isTransitioning = false;

const letterContainer = document.getElementById('letter-container');
const animalImage = document.getElementById('animal-image');
const mainBg = document.getElementById('main-background');
const stageCounter = document.getElementById('stage-counter');
const progressBar = document.getElementById('progress-bar');
const hiddenInput = document.getElementById('hidden-input');
const gamePrompt = document.getElementById('game-prompt');

function initLevel() {
    const level = levels[currentLevelIndex];
    currentGuess = new Array(level.name.length).fill("");
    currentIndex = 0;
    isTransitioning = false;

    // Update UI elements
    animalImage.src = level.image;
    mainBg.style.backgroundImage = `url('${level.bg}')`;
    gamePrompt.textContent = level.prompt;
    stageCounter.textContent = `Stage ${currentLevelIndex + 1} of ${levels.length}`;
    progressBar.style.width = `${((currentLevelIndex + 1) / levels.length) * 100}%`;

    // Render letter boxes
    letterContainer.innerHTML = '';
    currentGuess.forEach((_, i) => {
        const box = document.createElement('div');
        box.className = 'letter-box';
        box.setAttribute('data-index', i);
        box.onclick = () => focusBox(i);
        letterContainer.appendChild(box);
    });

    updateUI();
    hiddenInput.focus();
}

function focusBox(index) {
    if (isTransitioning) return;
    currentIndex = index;
    updateUI();
    hiddenInput.focus();
}

function updateUI() {
    const boxes = document.querySelectorAll('.letter-box');
    boxes.forEach((box, i) => {
        box.textContent = currentGuess[i];
        box.classList.remove('active', 'wrong', 'correct');
        if (i === currentIndex && !isTransitioning) {
            box.classList.add('active');
        }
    });
}

window.addEventListener('keydown', (e) => {
    if (isTransitioning) return;
    
    const solution = levels[currentLevelIndex].name;

    if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        currentGuess[currentIndex] = e.key.toUpperCase();
        if (currentIndex < solution.length - 1) {
            currentIndex++;
        }
        updateUI();
        checkGuess();
    } else if (e.key === 'Backspace') {
        if (currentGuess[currentIndex] === "" && currentIndex > 0) {
            currentIndex--;
        }
        currentGuess[currentIndex] = "";
        updateUI();
    } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) currentIndex--;
        updateUI();
    } else if (e.key === 'ArrowRight') {
        if (currentIndex < solution.length - 1) currentIndex++;
        updateUI();
    }
});

function checkGuess() {
    const solution = levels[currentLevelIndex].name;
    const guessStr = currentGuess.join('');
    const boxes = document.querySelectorAll('.letter-box');

    if (guessStr === solution) {
        isTransitioning = true;
        boxes.forEach(box => box.classList.add('correct'));
        triggerConfetti();
        
        setTimeout(() => {
            if (currentLevelIndex < levels.length - 1) {
                currentLevelIndex++;
                initLevel();
            } else {
                gamePrompt.textContent = "Congratulations! You've identified all the animals!";
                animalImage.parentElement.innerHTML = `
                    <div class="flex flex-col items-center justify-center p-12 text-center h-full">
                        <span class="material-symbols-outlined text-[80px] text-tertiary mb-4">emoji_events</span>
                        <h3 class="font-headline-md text-white text-2xl mb-2">Grand Explorer!</h3>
                        <button onclick="location.reload()" class="mt-6 glass-pill px-8 py-3 text-primary font-bold rounded-full">Play Again</button>
                    </div>
                `;
                letterContainer.innerHTML = '';
            }
        }, 2000);
    } else if (!currentGuess.includes("")) {
        boxes.forEach(box => {
            box.classList.add('wrong');
            setTimeout(() => box.classList.remove('wrong'), 500);
        });
    }
}

function revealHint() {
    if (isTransitioning) return;
    const solution = levels[currentLevelIndex].name;
    for (let i = 0; i < solution.length; i++) {
        if (currentGuess[i] === "") {
            currentGuess[i] = solution[i];
            if (i < solution.length - 1) {
                currentIndex = i + 1;
            } else {
                currentIndex = i;
            }
            updateUI();
            checkGuess();
            break;
        }
    }
    hiddenInput.focus();
}

function skipLevel() {
    if (isTransitioning) return;
    if (currentLevelIndex < levels.length - 1) {
        currentLevelIndex++;
        initLevel();
    }
}

function triggerConfetti() {
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#ddb7ff', '#4edea3', '#0566d9', '#f0dbff'][Math.floor(Math.random() * 4)];
        confetti.style.top = '-20px';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(confetti);

        const animation = confetti.animate([
            { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate3d(${(Math.random() - 0.5) * 300}px, 100vh, 0) rotate(${Math.random() * 1000}deg)`, opacity: 0 }
        ], {
            duration: 1500 + Math.random() * 2500,
            easing: 'cubic-bezier(0.1, 0.8, 1, 1)'
        });

        animation.onfinish = () => confetti.remove();
    }
}

window.onload = () => {
    initLevel();
    document.addEventListener('click', () => hiddenInput.focus());
};