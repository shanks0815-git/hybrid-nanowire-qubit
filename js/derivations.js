/* derivations.js -- the page with the derivation: the typed pages or the LaTeX source */
"use strict";

const name = "cw_cpr";
const d = documents[name];

async function get_source() {
  const answer = await fetch(ROOT + "tex/" + name + ".tex.txt");
  if (!answer.ok) {
    throw new Error("not found");
  }
  return answer.text();
}

// kind is typed or source
async function show_pages(kind) {
  const buttons = document.querySelectorAll("#view_choice button");
  for (let k = 0; k < buttons.length; k++) {
    const choice = buttons[k].dataset.choice;
    buttons[k].classList.toggle("on", choice === kind);
    buttons[k].setAttribute("aria-pressed", choice === kind);
  }

  const box = get("document_pictures");
  if (kind === "typed") {
    let html = "";
    for (let k = 0; k < d.typed.length; k++) {
      html = html + '<img loading="lazy" src="' + ROOT + "tex/" + name + "/" + d.typed[k] + '" alt="Page ' + (k + 1) + '">';
    }
    box.innerHTML = '<div class="pages">' + html + "</div>";
  }
  if (kind === "source") {
    box.innerHTML = "<pre>Loading…</pre>";
    let text = "The LaTeX source could not be loaded.";
    try {
      text = await get_source();
    } catch (error) {
      // the message above is shown
    }
    if (box.querySelector("pre")) {
      box.querySelector("pre").textContent = text;
    }
  }
}


// ---------------------------------------------------------------------------
// start
get("document_title").textContent = d.title;
get("document_about").textContent = d.about;
get("document_pages").textContent = d.typed.length + " typed pages. File: " + d.file;
get("document_key").innerHTML = d.key;
draw_math(get("document_key"));

const view_buttons = document.querySelectorAll("#view_choice button");
for (let k = 0; k < view_buttons.length; k++) {
  view_buttons[k].addEventListener("click", function () {
    show_pages(view_buttons[k].dataset.choice);
  });
}
get("copy_button").addEventListener("click", async function () {
  try {
    copy_text(await get_source(), "LaTeX source copied");
  } catch (error) {
    show_message("The LaTeX source could not be loaded.");
  }
});
show_pages("typed");
