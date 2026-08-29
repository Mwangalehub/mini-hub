
const likeBtn = document.getElementById('like-btn');
const likeCountSpan = document.getElementById('like-count');


let likes = 7000; 
let hasLiked = false;


likeBtn.addEventListener('click', () => {
  if (!hasLiked) {
    
    likes++; 
    
    
    likeCountSpan.textContent = likes.toLocaleString(); 
    
    
    likeBtn.textContent = 'Liked!';
    likeBtn.classList.add('liked');
    
    
    hasLiked = true; 
  } else {
    
    likes--;
    likeCountSpan.textContent = likes.toLocaleString();
    likeBtn.textContent = 'like my project';
    likeBtn.classList.remove('liked');
    hasLiked = false;
  }
});
