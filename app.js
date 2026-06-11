/* ══════════════════════════════════════════
   TAB SWITCHING
═══════════════════════════════════════════ */
function showTab(id, btn) {
    document.querySelectorAll('.tab-section').forEach(function (s) {
        s.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
}

/* helper — writes into output pre */
function out(id, html) {
    document.getElementById(id).innerHTML = html;
}

/* ══════════════════════════════════════════
   QUESTION 1
═══════════════════════════════════════════ */

/* Part i — Get element by id "main-content" */
var mainContent = document.getElementById('main-content');

out('out1i',
    '<span class="lbl">Variable name :</span> <span class="val">mainContent</span>\n' +
    '<span class="lbl">tagName       :</span> <span class="val">' + mainContent.tagName + '</span>\n' +
    '<span class="lbl">id            :</span> <span class="val">' + mainContent.id + '</span>\n' +
    '<span class="lbl">class         :</span> <span class="val">' + mainContent.className + '</span>'
);

/* Part ii — Display all child elements of "main-content" */
var children = mainContent.children;
var t2 = '<span class="lbl">Total children : ' + children.length + '</span>\n';
for (var i = 0; i < children.length; i++) {
    t2 += '\n<span class="lbl">[' + i + ']</span> <span class="val">' +
        children[i].innerHTML.trim() + '</span>';
}
out('out1ii', t2);

/* Part iii — Get all elements of class "render" and show innerHTML */
var renderEls = document.getElementsByClassName('render');
var t3 = '<span class="lbl">Total .render elements : ' + renderEls.length + '</span>\n';
for (var j = 0; j < renderEls.length; j++) {
    t3 += '\n<span class="lbl">[' + j + ']</span> <span class="val">' +
        renderEls[j].innerHTML.trim() + '</span>';
}
out('out1iii', t3);

/* Part iv — Fill input "first-name" using JavaScript */
document.getElementById('first-name').value = 'Tasbiha';

out('out1iv',
    '<span class="lbl">Code used:</span>\n' +
    '<span class="val">getElementById("first-name").value = "Tasbiha"</span>\n\n' +
    '<span class="ok">✓ Input filled with : Tasbiha</span>'
);

/* Part v — Fill "last-name" and "email" */
document.getElementById('last-name').value = 'Zaman';
document.getElementById('email').value = 'tasbiha@islamicbank.com';

out('out1v',
    '<span class="lbl">last-name input :</span>\n' +
    '<span class="ok">✓ Zaman</span>\n\n' +
    '<span class="lbl">email input :</span>\n' +
    '<span class="ok">✓ tasbiha@islamicbank.com</span>'
);


/* ══════════════════════════════════════════
   QUESTION 2
═══════════════════════════════════════════ */

/* Part i — Node type of "form-content" */
var formContent = document.getElementById('form-content');

out('out2i',
    '<span class="lbl">nodeType  :</span> <span class="node">' + formContent.nodeType + '</span>  <span class="val">→ ELEMENT_NODE</span>\n' +
    '<span class="lbl">nodeName  :</span> <span class="val">' + formContent.nodeName + '</span>\n' +
    '<span class="lbl">nodeValue :</span> <span class="val">' + formContent.nodeValue + '</span>'
);

/* Part ii — Node type of "lastName" and its child node */
var lastNameEl = document.getElementById('lastName');
var lastNameChild = lastNameEl.firstChild;

out('out2ii',
    '<span class="lbl">lastName element :</span>\n' +
    '  <span class="lbl">nodeType  </span><span class="node">' + lastNameEl.nodeType + '</span> <span class="val">→ ELEMENT_NODE</span>\n' +
    '  <span class="lbl">nodeName  </span><span class="val">' + lastNameEl.nodeName + '</span>\n\n' +
    '<span class="lbl">firstChild (text node) :</span>\n' +
    '  <span class="lbl">nodeType  </span><span class="node">' + lastNameChild.nodeType + '</span> <span class="val">→ TEXT_NODE</span>\n' +
    '  <span class="lbl">nodeValue </span><span class="val">"' + lastNameChild.nodeValue.trim() + '"</span>'
);

/* Part iii — Update child node of "lastName" */
lastNameEl.firstChild.nodeValue = 'Last Name: Tasbiha Zaman';

out('out2iii',
    '<span class="lbl">Updated nodeValue to :</span>\n' +
    '<span class="upd">✓ "Last Name: Tasbiha Zaman"</span>\n\n' +
    '<span class="lbl">innerHTML now :</span>\n' +
    '<span class="val">' + lastNameEl.innerHTML + '</span>'
);

/* Part iv — First and last child of "main-content" */
var firstEl = mainContent.firstElementChild;
var lastEl = mainContent.lastElementChild;

out('out2iv',
    '<span class="lbl">firstElementChild :</span>\n' +
    '<span class="val">' + firstEl.outerHTML.trim() + '</span>\n\n' +
    '<span class="lbl">lastElementChild :</span>\n' +
    '<span class="val">' + lastEl.outerHTML.trim() + '</span>'
);

/* Part v — Next and previous siblings of "lastName" */
var lnEl = document.getElementById('lastName');
var prevEl = lnEl.previousElementSibling;
var nextEl = lnEl.nextElementSibling;

out('out2v',
    '<span class="lbl">previousElementSibling :</span>\n' +
    '<span class="val">' + (prevEl ? prevEl.outerHTML.trim() : 'null') + '</span>\n\n' +
    '<span class="lbl">nextElementSibling :</span>\n' +
    '<span class="val">' + (nextEl ? nextEl.outerHTML.trim() : 'null') + '</span>'
);

/* Part vi — Parent node and node type of "email" input */
var emailEl = document.getElementById('email');
var parentNd = emailEl.parentNode;

out('out2vi',
    '<span class="lbl">email element :</span>\n' +
    '  <span class="lbl">nodeType  </span><span class="node">' + emailEl.nodeType + '</span> <span class="val">→ ELEMENT_NODE</span>\n' +
    '  <span class="lbl">nodeName  </span><span class="val">' + emailEl.nodeName + '</span>\n\n' +
    '<span class="lbl">parentNode :</span>\n' +
    '  <span class="lbl">nodeName  </span><span class="val">' + parentNd.nodeName + '</span>\n' +
    '  <span class="lbl">id        </span><span class="val">"' + parentNd.id + '"</span>\n' +
    '  <span class="lbl">nodeType  </span><span class="node">' + parentNd.nodeType + '</span> <span class="val">→ ELEMENT_NODE</span>'
);