class BoxShadow {
    constructor(horisontal, vertical, blur, spread, elementOpacity) {
        this.inset = '';
        this.horisontal = horisontal;
        this.vertical = vertical;
        this.blur = blur;
        this.spread = spread;
        this.shadowColor = '34, 60, 80';
        this.elementOpacity = elementOpacity;
    }

    showCSS(code) {
        code.innerHTML = `<span class="hljs-attribute">-webkit-box-shadow:</span> <span class="hljs-number">${this.horisontal}px</span> <span class="hljs-number">${this.vertical}px</span> <span class="hljs-number">${this.blur}px</span> <span class="hljs-number">${this.spread}px</span> <span class="hljs-built_in">rgba</span>(${this.shadowColor}, ${this.elementOpacity})${this.inset};
                     <br>
                    <span class="hljs-attribute">-moz-box-shadow:</span> <span class="hljs-number">${this.horisontal}px</span> <span class="hljs-number">${this.vertical}px</span> <span class="hljs-number">${this.blur}px</span> <span class="hljs-number">${this.spread}px</span> <span class="hljs-built_in">rgba</span>(${this.shadowColor}, ${this.elementOpacity})${this.inset};
                     <br>
                     <span class="hljs-attribute">box-shadow:</span> <span class="hljs-number">${this.horisontal}px</span> <span class="hljs-number">${this.vertical}px</span> <span class="hljs-number">${this.blur}px</span> <span class="hljs-number">${this.spread}px</span> <span class="hljs-built_in">rgba</span>(${this.shadowColor}, ${this.elementOpacity})${this.inset};`;
    }

    setShadow(element, code) {
        element.style.boxShadow = `${this.horisontal}px ${this.vertical}px ${this.blur}px ${this.spread}px rgba(${this.shadowColor}, ${this.elementOpacity})${this.inset}`;
        this.showCSS(code);
    }

    static customize(elementColor, element) {
        element.style.backgroundColor = elementColor;
    }

    setNewProp(inset, horisontal, vertical, blur, spread, elementOpacity, element, code) {
        this.inset = inset;
        this.horisontal = horisontal;
        this.vertical = vertical;
        this.blur = blur;
        this.spread = spread;
        this.elementOpacity = elementOpacity;
        this.setShadow(element, code);
    }
}

/*Variables*/
let element = document.getElementById('element');
let back = document.getElementById('back');
let code = document.getElementById('code');
let horisontal = document.getElementById('horisontal');
let vertical = document.getElementById('vertical');
let blur = document.getElementById('blur');
let spread = document.getElementById('spread');
let elementOpacity = document.getElementById('opacity');
let shadowColor = $('#shadow-color');
let elementColor = $('#element-color');
let backColor = $('#back-color');
let shadow = new BoxShadow(horisontal.value, vertical.value, blur.value, spread.value, elementOpacity.value);
let examples = document.querySelectorAll('.proto__item');

shadow.setShadow(element, code);

/*Events*/
inset.oninput = () => {
    shadow.inset = inset.checked ? ' inset' : '';
    shadow.setShadow(element, code);
};

horisontal.oninput = () => {
    shadow.horisontal = horisontal.value;
    shadow.setShadow(element, code);
};

vertical.oninput = () => {
    shadow.vertical = vertical.value;
    shadow.setShadow(element, code);
};

blur.oninput = () => {
    shadow.blur = blur.value;
    shadow.setShadow(element, code);
};

spread.oninput = () => {
    shadow.spread = spread.value;
    shadow.setShadow(element, code);
};

shadowColor.on('move.spectrum', function (e, tinyColor) {
    shadow.shadowColor = `${Math.round(tinyColor._r)},  ${Math.round(tinyColor._g)},  ${Math.round(tinyColor._b)}`;
    shadow.setShadow(element, code);
});

shadowColor.on('change.spectrum', function (e, tinyColor) {
    shadow.shadowColor = `${Math.round(tinyColor._r)},  ${Math.round(tinyColor._g)},  ${Math.round(tinyColor._b)}`;
    shadow.setShadow(element, code);
});

elementColor.on('move.spectrum', function (e, tinyColor) {
    let elementColor = `rgb(${Math.round(tinyColor._r)},  ${Math.round(tinyColor._g)},  ${Math.round(tinyColor._b)})`;
    BoxShadow.customize(elementColor, element);
});

elementColor.on('change.spectrum', function (e, tinyColor) {
    let elementColor = `rgb(${Math.round(tinyColor._r)},  ${Math.round(tinyColor._g)},  ${Math.round(tinyColor._b)})`;
    BoxShadow.customize(elementColor, element);
});

backColor.on('move.spectrum', function (e, tinyColor) {
    let elementColor = `rgb(${Math.round(tinyColor._r)},  ${Math.round(tinyColor._g)},  ${Math.round(tinyColor._b)})`;
    BoxShadow.customize(elementColor, back);
});

backColor.on('change.spectrum', function (e, tinyColor) {
    let elementColor = `rgb(${Math.round(tinyColor._r)},  ${Math.round(tinyColor._g)},  ${Math.round(tinyColor._b)})`;
    BoxShadow.customize(elementColor, back);
});

elementOpacity.oninput = () => {
    shadow.elementOpacity = elementOpacity.value;
    shadow.setShadow(element, code);
};

/*Examples*/

for(let i=0; i < examples.length; i++) {
    examples[i].onclick = () => {
        let horisontalRange = $("#horisontal").data("ionRangeSlider");
        let verticalRange = $("#vertical").data("ionRangeSlider");
        let blurRange = $("#blur").data("ionRangeSlider");
        let spreadRange = $("#spread").data("ionRangeSlider");
        let opacityRange = $("#opacity").data("ionRangeSlider");

        let shadowProps = JSON.parse(examples[i].getAttribute('data-shadow'));
        if (shadowProps[0] === 1) {
            shadowProps[0] = ' inset';
        } else {
            shadowProps[0] = '';
        }

        shadow.setNewProp(shadowProps[0], shadowProps[1], shadowProps[2], shadowProps[3], shadowProps[4], shadowProps[5], element, code);

        inset.checked = shadowProps[0] === ' inset';

        horisontalRange.update({
            from: shadowProps[1],
        });
        verticalRange.update({
            from: shadowProps[2],
        });
        blurRange.update({
            from: shadowProps[3],
        });
        spreadRange.update({
            from: shadowProps[4],
        });
        opacityRange.update({
            from: shadowProps[5],
        });
    }
}

/*Range*/
$("#horisontal").ionRangeSlider({
    skin: "flat",
    min: -100,
    max: 100,
    postfix: 'px',
});

$("#vertical").ionRangeSlider({
    skin: "flat",
    min: -100,
    max: 100,
    postfix: 'px',
});

$("#blur").ionRangeSlider({
    skin: "flat",
    min: 0,
    max: 100,
    postfix: 'px',
});

$("#spread").ionRangeSlider({
    skin: "flat",
    min: -100,
    max: 100,
    postfix: 'px',
});

$("#opacity").ionRangeSlider({
    skin: "flat",
    min: 0,
    max: 1,
    step: 0.01,
});

/*ColorPicker*/
shadowColor.spectrum({
    color: "#223c50",
    preferredFormat: "hex",
    allowEmpty: false,
    showInput: true,
    showButtons: false,
});
elementColor.spectrum({
    color: "#ffffff",
    preferredFormat: "hex",
    allowEmpty: false,
    showInput: true,
    showButtons: false,
});
backColor.spectrum({
    color: "#f7f8fc",
    preferredFormat: "hex",
    allowEmpty: false,
    showInput: true,
    showButtons: false,
});
$( document ).ready(function() {
  /*highlight*/
  hljs.initHighlightingOnLoad();
});
