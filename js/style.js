const navBtn = document.getElementById("nav-toggle");
const links = document.getElementById("nav-items");

navBtn.addEventListener("click", () => {
  links.classList.toggle("showNav");

  // if(btn.style.display === 'none'){
  //   btn.style.display = "inline-block";
  // }else {
  //   btn.style.display = 'none'
  // }
});

// api section

function httpGetAsync(url, callback) {
  const xmlHttp = new XMLHttpRequest();
  xmlHttp.onreadystatechange = function () {
    if (xmlHttp.readyState === 4 && xmlHttp.status === 200)
      callback(xmlHttp.responseText);
  };
  xmlHttp.open("GET", url, true); // true for asynchronous
  xmlHttp.send(null);
}

const url =
  "https://exchange-rates.abstractapi.com/v1/live/?api_key=9b970c19a5384fc29dd7ea8ec34e050c&base=USD&target=EUR";

httpGetAsync(url);