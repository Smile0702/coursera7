window.onload = function() {
  console.log("Page loaded – running addTabIndex()");
  addTabIndex();
  addEventListeners();
};

// Add tabindex automatically
function addTabIndex() {
  const figures = document.querySelectorAll("figure");

  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");
    console.log("Tabindex added to figure " + (i + 1));
  }
}

// Add mouse + keyboard events
function addEventListeners() {
  const figures = document.querySelectorAll("figure");

  figures.forEach(fig => {
    // Mouse events
    fig.addEventListener("mouseover", function() {
      fig.classList.add("hover");
      console.log("mouseover triggered");
    });

    fig.addEventListener("mouseleave", function() {
      fig.classList.remove("hover");
      console.log("mouseleave triggered");
    });

    // Keyboard focus
    fig.addEventListener("focus", function() {
      fig.classList.add("focus");
      console.log("focus triggered");
    });

    fig.addEventListener("blur", function() {
      fig.classList.remove("focus");
      console.log("blur triggered");
    });
  });
}
