// Select the HTML elements
const likeBtn = document.getElementById('like-btn');
const likeCountSpan = document.getElementById('like-count');

// Initialize the starting number of likes
let likes = 7000; 
let hasLiked = false;

// Listen for a click event
likeBtn.addEventListener('click', () => {
  if (!hasLiked) {
    // Increment the counter
    likes++; 
    
    // Update the display text
    likeCountSpan.textContent = likes.toLocaleString(); 
    
    // Change button text and appearance
    likeBtn.textContent = 'Liked!';
    likeBtn.classList.add('liked');
    
    // Lock the interaction
    hasLiked = true; 
  } else {
    // Optional: Unlike if clicked again
    likes--;
    likeCountSpan.textContent = likes.toLocaleString();
    likeBtn.textContent = 'like my project';
    likeBtn.classList.remove('liked');
    hasLiked = false;
  }
});
