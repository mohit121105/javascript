let count = Number(localStorage.getItem('smartIndiaVisits') || 0);
count++;
localStorage.setItem('smartIndiaVisits', count);

document.getElementById('visitCount').innerText = count;
document.getElementById('dateDisplay').innerText = new Date().toDateString();

let last = sessionStorage.getItem('lastSection');
document.getElementById('lastPage').innerText = last || 'No previous section';
sessionStorage.setItem('lastSection', 'Home');
