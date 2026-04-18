// 3D SCROLL

// zSpacing - distance from card to text on z-axis
// lastPos - all elements have animation on start position, when preload page
// mainFrames - main parent element - frame;
// delta - element`s last position with scroll, conditional value, use for animate frames on z-axios; delta become bigger or smaller - depends on scrolling(top or bottom)
// -5.5 - swipe speed
// i - indexCurrentElement

const zSpacing = -1000;
let lastPos = zSpacing / 5;
const mainFrames = document.getElementsByClassName('gallery__frame');
const frames = Array.from(mainFrames);
let zVals = frames.map((_, i) => i * zSpacing + zSpacing);

window.onscroll = function () {
  const top = document.documentElement.scrollTop;
  const delta = lastPos - top;
  lastPos = top;

  frames.forEach((currentElement, i) => {
    zVals[i] += delta * -6.5;

    const frame = frames[i];

    const transform = `translateZ(${zVals[i]}px)`;
    const opacity = 1;

    frame.setAttribute('style', `transform: ${transform}; opacity: ${opacity}`);
  });
};

window.scrollTo(0, 1);

// AUDIO - ambient background music
const soundButton = document.querySelector('.soundbutton');
const audio = document.querySelector('.audio');

// Only attach events if soundbutton exists
if (soundButton) {
  soundButton.addEventListener('click', e => {
    soundButton.classList.toggle('paused');
    audio.paused ? audio.play() : audio.pause();
  });
}

// Play ambient audio on focus
window.onfocus = function () {
  if (audio && soundButton && !soundButton.classList.contains('paused')) {
    audio.play();
  }
};

// Pause ambient audio on blur
window.onblur = function () {
  if (audio) {
    audio.pause();
  }
};

// VIDEO SOUND BUTTON - 3menit video control
const unmuteButton = document.querySelector('.frame__unmute-btn');
let videoSoundControl = null;

// Initialize video sound control
function initVideoSoundControl() {
  if (unmuteButton) {
    let nextFrame = unmuteButton.closest('.gallery__frame').nextElementSibling;
    while (nextFrame && !nextFrame.querySelector('video')) {
      nextFrame = nextFrame.nextElementSibling;
    }

    if (nextFrame) {
      videoSoundControl = nextFrame.querySelector('video');
    }
  }
}

// Call after DOM is ready
setTimeout(initVideoSoundControl, 100);

if (unmuteButton) {
  unmuteButton.addEventListener('click', (e) => {
    e.stopPropagation();

    if (videoSoundControl) {
      unmuteButton.classList.toggle('paused');

      if (unmuteButton.classList.contains('paused')) {
        // Muted state
        videoSoundControl.muted = true;
      } else {
        // Unmuted state
        videoSoundControl.removeAttribute('muted');
        videoSoundControl.currentTime = 0;
        videoSoundControl.play().catch(err => console.log('Play error:', err));
      }
    }
  });
}
