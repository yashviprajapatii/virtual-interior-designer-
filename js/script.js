function addFurniture(item) {
  const room = document.getElementById("room");

  const el = document.createElement("div");
  el.classList.add("furniture-item");
  el.innerText = item;

  el.style.position = "absolute";
  el.style.cursor = "grab";

  // start position
  el.style.left = "50px";
  el.style.top = "50px";

  let offsetX = 0;
  let offsetY = 0;

  el.onmousedown = function (e) {
    e.preventDefault();

    const roomRect = room.getBoundingClientRect();

    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;

    document.onmousemove = function (e) {
      let x = e.clientX - roomRect.left - offsetX;
      let y = e.clientY - roomRect.top - offsetY;

      // keep inside room
      x = Math.max(0, Math.min(x, room.clientWidth - el.offsetWidth));
      y = Math.max(0, Math.min(y, room.clientHeight - el.offsetHeight));

      el.style.left = x + "px";
      el.style.top = y + "px";
    };

    document.onmouseup = function () {
      document.onmousemove = null;
      document.onmouseup = null;
    };
  };

  // click to delete
  el.onclick = function () {
    el.remove();
  };

  room.appendChild(el);
}

/* CHANGE THEME */
function changeTheme() {
  const room = document.getElementById("room");

  const colors = [
    "#f5deb3",
    "#d8bfd8",
    "#cce7ff",
    "#d5f5e3",
    "#f9e79f",
    "#fadbd8"
  ];

  const random = colors[Math.floor(Math.random() * colors.length)];
  room.style.background = random;
}

/* RESET ROOM */
function resetRoom() {
  const room = document.getElementById("room");
  room.innerHTML = "<h3>Your Room Design</h3>";
  room.style.background = "white";
}

/* SAVE DESIGN */
function saveRoom() {
  const room = document.getElementById("room").innerHTML;
  localStorage.setItem("savedRoom", room);
  alert("Design Saved Successfully!");
}

/* LOAD DESIGN */
window.onload = function () {
  const saved = localStorage.getItem("savedRoom");

  if (saved) {
    document.getElementById("room").innerHTML = saved;

    // re-enable delete after reload
    let items = document.querySelectorAll(".furniture-item");

    items.forEach((el) => {
      el.onclick = function () {
        el.remove();
      };
    });
  }
};