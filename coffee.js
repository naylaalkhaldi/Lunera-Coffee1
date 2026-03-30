const add = document.querySelectorAll('.add');

add.forEach(e => {
    e.addEventListener('click', () => {
        const p= e.previousElementSibling.lastElementChild;
        const itemadd = e.firstElementChild;
        const itemrmv = e.lastElementChild;

        e.classList.toggle('none');
        itemadd.classList.toggle('hide');
            itemrmv.classList.toggle('show');
            p.classList.toggle('show');
    })
     
});


function showMore() {
  var text = document.getElementById("moreText");
  var btn = document.getElementById("btn");

  if (text.style.display === "none") {
    text.style.display = "block";
    btn.innerHTML = "Show Less";
  } else {
    text.style.display = "none";
    btn.innerHTML = "Learn More";
  }
}
