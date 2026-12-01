/* jshint esversion: 6 */
/* global document, XMLHttpRequest, XSLTProcessor */

function init() {
    "use strict";

    let revealButton = document.querySelector(".reveal-button");
    let musicList = document.querySelector(".music-list");

    revealButton.addEventListener("click", function () {
        "use strict";

        if (musicList.innerHTML === "") {

            let xmlRequest = new XMLHttpRequest();

            xmlRequest.open("GET", "resources/music.xml", true);
            xmlRequest.send();

            xmlRequest.onload = function () {
                "use strict";

                let xmlDoc = xmlRequest.responseXML;

                let xslRequest = new XMLHttpRequest();

                xslRequest.open("GET", "resources/music.xsl", true);
                xslRequest.send();

                xslRequest.onload = function () {
                    "use strict";

                    let xslDoc = xslRequest.responseXML;

                    let xsltProcessor = new XSLTProcessor();

                    xsltProcessor.importStylesheet(xslDoc);

                    let resultDocument = xsltProcessor.transformToFragment(xmlDoc, document);

                    musicList.appendChild(resultDocument);

                    revealButton.textContent = "Hide Music";
                };
            };

        } else {
            musicList.innerHTML = "";
            revealButton.textContent = "Reveal Music";
        }
    });
}

window.onload = function () {
    "use strict";
    init();
};
