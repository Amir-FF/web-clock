let $ = document;



//! Making minutes
let divClassWallClockSelect = $.querySelector (".wall-clock")
let divClassMinutes, divClassPm, divClassRm, u = 1;

for (let i = 1; i < 13; i++) {

    divClassMinutes = $.createElement ("div")
    divClassMinutes.classList.add ("minutes-" + i)

    
    while (u <= (i * 4)) {
        
        divClassPm = $.createElement ("div")
        divClassPm.classList.add ("pm-" + u)

        divClassRm = $.createElement ("div")
        divClassRm.classList.add ("rm-" + u)

        divClassPm.appendChild (divClassRm)
        divClassMinutes.appendChild (divClassPm)


        u++
    }


    divClassWallClockSelect.appendChild (divClassMinutes)
}



//! unify h && r && p
let hAllUnify, rAllUnify, pAllUnify;

for (let i = 1; i < 13; i++) {
    
    // unify h
    hAllUnify = $.querySelector (".h-" + i)
    hAllUnify.classList.add ("unify-h")


    // unify r
    rAllUnify = $.querySelector (".r-" + i)

    switch (i) {
        case 3:
            rAllUnify.classList.add ("unify-r-3-and-9")         
        break;

        case 9:
            rAllUnify.classList.add ("unify-r-3-and-9")
        break;
        
        default:
            rAllUnify.classList.add ("unify-r")
        break;
    }
        
        
    if (i % 3 === 0) {
        rAllUnify.classList.add ("unify-r-3-and-6-and-9-and-12")
    }


    // unify p
    pAllUnify = $.querySelector (".p-" + i)

    if (pAllUnify) {
        pAllUnify.classList.add ("unify-p")
    }
}



//! unify rm && pm and is add
let rmAllUnify, pmAllUnify, width, height, bottom, left, rotate;

for (let i = 1; i < 49; i++) {

    //* unify pm && rm
    // pm
    pmAllUnify = $.querySelector (".pm-" + i)
    pmAllUnify.classList.add ("unify-pm")

    // rm
    rmAllUnify = $.querySelector (".rm-" + i)
    rmAllUnify.classList.add ("unify-rm")


    //* add pm && width && height && left && bottom;
    //* add rm transform:rotate;
    switch (i) {

        case 1:

            // pm
            left = 274.38;
            bottom = 490.57;
            width = 274.38 + 222.82;
            height = 1.26 + 490.57;

            // rm
            rotate = 6.04;
        break;

        case 2:

            // pm
            left = 299.44;
            bottom = 486.53;
            width = 299.44 + 197.01;
            height = 5.22 + 486.53;

            // rm
            rotate = 11.84;
        break;

        case 3:

            // pm
            left = 324;
            bottom = 479.86;
            width = 324 + 171.71;
            height = 479.86 + 11.89;

            // rm
            rotate = 17.94;
        break;

        case 4:

            // pm
            left = 347.67;
            bottom = 470.66;
            width = 347.67 + 147.34;
            height =  470.66 + 21.18;

            // rm
            rotate = 24.07;
        break;

        case 5:

            // pm
            left = 391.52;
            bottom = 445.15;
            width = 391.52 + 102.27;
            height =  445.15 + 47.12;

            // rm
            rotate = 35.93;
        break;
        
        case 6:

            // pm
            left = 411.27;
            bottom = 429.09;
            width = 411.27 + 81.99;
            height =  429.09 + 63.54;

            // rm
            rotate = 41.98;
        break;

        case 7:

            // pm
            left = 429.21;
            bottom = 411.14;
            width = 429.21 + 63.6;
            height = 411.14 + 81.91;

            // rm
            rotate = 47.93;
        break;

        case 8:

            // pm
            left = 445.25;
            bottom = 391.37;
            width = 445.25 + 47.18;
            height = 391.37 + 102.19;

            // rm
            rotate = 53.87;
        break;

        case 9:

        // pm
            left = 470.74;
            bottom = 347.5;
            width = 470.74 + 21.18;
            height = 347.5 + 147.31;

            // rm
            rotate = 65.9;
        break;
        
        case 10:

            // pm
            left = 479.91;
            bottom = 323.85;
            width = 479.91 + 11.89;
            height = 323.85 + 171.7;

            // rm
            rotate = 71.99;
        break;

        case 11:

            // pm
            left = 486.55;
            bottom = 299.37;
            width = 486.55 + 5.23;
            height = 299.37 + 196.97;

            // rm
            rotate = 78.13;
        break;

        case 12:

            // pm
            left = 490.59;
            bottom = 274.29;
            width = 490.59 + 1.25;
            height = 274.29 + 222.86;

            // rm
            rotate = 84.04;
        break;

        case 13:

            // pm
            left = 490.59;
            bottom = 222.87;
            width = 490.59 + 1.25;
            height = 222.87 + 274.29;

            // rm
            rotate = 95.93;
        break;
        
        case 14:

            // pm
            left = 486.56;
            bottom = 197.07;
            width = 486.56 + 5.21;
            height = 197.07 + 299.28;

            // rm
            rotate = 101.81;
        break;

        case 15:

            // pm
            left = 479.92;
            bottom = 171.74;
            width = 479.92 + 11.88;
            height = 171.74 + 323.81;

            // rm
            rotate = 107.98;
        break;

        case 16:

            // pm
            left = 470.74;
            bottom = 147.32;
            width = left + 21.18;
            height = bottom + 347.5;

            // rm
            rotate = 114.04;
        break;

        case 17:

            // pm
            left = 445.24;
            bottom = 102.18;
            width = left + 47.19;
            height = bottom + 391.4;

            // rm
            rotate = 126;
        break;

        case 18:

            // pm
            left = 429.2;
            bottom = 81.9;
            width = left + 63.61;
            height = bottom + 411.15;

            // rm
            rotate = 132.06;
        break;

        case 19:

            // pm
            left = 411.2;
            bottom = 63.47;
            width = left + 82.06;
            height = bottom + 429.16;

            // rm
            rotate = 137.94;
        break;

        case 20:

            // pm
            left = 391.47;
            bottom = 47.09;
            width = left + 102.32;
            height = bottom + 445.19;

            // rm
            rotate = 143.96;
        break;

        case 21:

            // pm
            left = 347.52;
            bottom = 21.1;
            width = left + 147.49;
            height = bottom + 470.74;

            // rm
            rotate = 155.93;
        break;

        case 22:

            // pm
            left = 323.82;
            bottom = 11.83;
            width = left + 171.89;
            height = bottom + 479.92;

            // rm
            rotate = 162.08;
        break;

        case 23:

            // pm
            left = 299.35;
            bottom = 5.2;
            width = left + 197.1;
            height = bottom + 486.55;

            // rm
            rotate = 168.07;
        break;

        case 24:

            // pm
            left = 274.28;
            bottom = 1.25;
            width = left + 222.93;
            height = bottom + 490.59;

            // rm
            rotate = 174.05;
        break;

        case 25:

            // pm
            left = 222.82;
            bottom = 1.25;
            width = left + 274.39;
            height = bottom + 490.58;

            // rm
            rotate = 5.96;
        break;

        case 26:

            // pm
            left = 197.02;
            bottom = 5.21;
            width = left + 299.42;
            height = bottom + 486.54;

            // rm
            rotate = 180 - 168.01;
        break;

        case 27:

            // pm
            left = 171.75;
            bottom = 11.88;
            width = left + 323.96;
            height = bottom + 479.87;

            // rm
            rotate = 180 - 162;
        break;

        case 28:

            // pm
            left = 147.41;
            bottom = 21.14;
            width = left + 347.6;
            height = bottom + 470.7;

            // rm
            rotate = 180 - 155.93;
        break;
        
        case 29:

            // pm
            left = 102.25;
            bottom = 47.14;
            width = left + 391.53;
            height = bottom + 445.14;

            // rm
            rotate = 180 - 143.96;
        break;

        case 30:

            // pm
            left = 81.98;
            bottom = 63.55;
            width = left + 411.28;
            height = bottom + 429.08;

            // rm
            rotate = 180 - 137.94;
        break;

        case 31:

            // pm
            left = 63.59;
            bottom = 81.93;
            width = left + 429.22;
            height = bottom + 411.13;

            // rm
            rotate = 180 - 132.06;
        break;

        case 32:

            // pm
            left = 47.16;
            bottom = 102.22;
            width = left + 445.27;
            height = bottom + 391.36;

            // rm
            rotate = 180 - 126;
        break;

        case 33:

            // pm
            left = 21.18;
            bottom = 147.32;
            width = left + 470.74;
            height = bottom + 347.5;

            // rm
            rotate = 180 - 114.04;
        break;

        case 34:

            // pm
            left = 11.87;
            bottom = 171.77;
            width = left + 479.93;
            height = bottom + 323.78;

            // rm
            rotate = 180 - 107.98;
        break;

        case 35:

            // pm
            left = 5.21;
            bottom = 197.05;
            width = left + 486.57;
            height = bottom + 299.29;

            // rm
            rotate = 180 - 101.88;
        break;

        case 36:

            // pm
            left = 1.24;
            bottom = 222.93;
            width = left + 490.6;
            height = bottom + 274.22;

            // rm
            rotate = 180 - 95.93;
        break;

        case 37:

            // pm
            left = 1.26;
            bottom = 274.33;
            width = left + 490.59;
            height = bottom + 222.83;

            // rm
            rotate = 180 - 84.06;
        break;

        case 38:

            // pm
            left = 5.24;
            bottom = 299.41;
            width = left + 486.54;
            height = bottom + 196.93;

            // rm
            rotate = 180 - 78.05;
        break;
        
        case 39:

            // pm
            left = 11.92;
            bottom = 323.94;
            width = left + 479.88;
            height = bottom + 171.61;

            // rm
            rotate = 180 - 71.97;
        break;

        case 40:

            // pm
            left = 21.23;
            bottom = 347.61;
            width = left + 470.7;
            height = bottom + 147.21;

            // rm
            rotate = 180 - 65.92;
        break;

        case 41:

            // pm
            left = 47.27;
            bottom = 391.5;
            width = left + 445.16;
            height = bottom + 102.07;

            // rm
            rotate = 180 - 53.9;
        break;

        case 42:

            // pm
            left = 63.66;
            bottom = 411.2;
            width = left + 429.16;
            height = bottom + 81.85;

            // rm
            rotate = 180 - 47.93;
        break;

        case 43:

            // pm
            left = 81.9;
            bottom = 429.17;
            width = left + 411.19;
            height = bottom + 63.61;

            // rm
            rotate = 180 - 42;
        break;

        case 44:

            // pm
            left = 102.17;
            bottom = 445.23;
            width = left + 391.41;
            height = bottom + 47.19;

            // rm
            rotate = 180 - 36;
        break;

        case 45:

            // pm
            left = 147.29;
            bottom = 470.73;
            width = left + 347.52;
            height = bottom + 21.19;

            // rm
            rotate = 180 - 24.07;
        break;

        case 46:

            // pm
            left = 171.66;
            bottom = 479.91;
            width = left + 323.85;
            height = bottom + 11.91;

            // rm
            rotate = 180 - 17.99;
        break;

        case 47:

            // pm
            left = 196.92;
            bottom = 486.55;
            width = left + 299.35;
            height = bottom + 5.24;

            // rm
            rotate = 180 - 11.9;
        break;
        
        case 48:

            // pm
            left = 222.72;
            bottom = 490.58;
            width = left + 274.32;
            height = bottom + 1.27;

            // rm
            rotate = 180 - 6.01;
        break;
    }

    //* add pm && rm
    // pm
    width = 500 - width;
    width = Number (width.toFixed(2))
    
    height = 500 - height;
    height = Number (height.toFixed(2))
    
    pmAllUnify.style.bottom = bottom + 'px';
    pmAllUnify.style.left = left + 'px';
    pmAllUnify.style.width = width + 'px';
    pmAllUnify.style.height = height + 'px';

    // rm
    rmAllUnify.style.transform = "rotate(" + rotate + "deg)";
}
////the end



//! start of the hour wall-clock && numerical-clock
let currentDate = new Date();


//* wall-clock
// seconds
let secondsClassDivSelect = $.querySelectorAll ('.seconds>div')
let s = currentDate.getSeconds() * 6;

secondsClassDivSelect.forEach(function (seconds) {
    seconds.style.transform = 'translate(-50%, -50%) rotate(' + s + 'deg)';
});


// minutes
let minutesClassDivSelect = $.querySelector ('.minutes')
let m = currentDate.getMinutes() * 6;
minutesClassDivSelect.style.transform = 'translate(-50%, -50%) rotate(' + m + 'deg)';


// hour
let hourClassDivSelect = $.querySelector ('.hour')

let h = currentDate.getHours() % 12;
h = h * 30; // h = deg

let mCopy = m;
while (mCopy % 72 !== 0) {
    mCopy -= 6;
}
mCopy = mCopy / 72;
mCopy = mCopy * 6;// add to h

h = h + mCopy;
hourClassDivSelect.style.transform = 'translate(-50%, -50%) rotate(' + h + 'deg)';
if (h === 360) {
    h = 0;
}
    
// start wall-clock
setInterval(() => {

    // seconds
    s += 6;
    secondsClassDivSelect.forEach(function (seconds) {
        seconds.style.transform = 'translate(-50%, -50%) rotate(' + s + 'deg)';
    });


    if (s === 360) {

        // minutes
        m += 6;
        minutesClassDivSelect.style.transform = 'translate(-50%, -50%) rotate(' + m + 'deg)';
        if (m === 360) {
            m = 0;
        }

        
        if (m % 72 === 0) {
            
            // hour
            h += 6;
            hourClassDivSelect.style.transform = 'translate(-50%, -50%) rotate(' + h + 'deg)';
            if (h === 360) {
                h = 0;
            }
        }
        

        s = 0;
    }
}, 1000);


//* numerical-clock
let numericalClockClassDivSelect = $.querySelector (".numerical-clock")

// get hour && minutes && seconds
let hour = currentDate.getHours(), minutes = String(currentDate.getMinutes()).padStart(2, '0'), seconds = String(currentDate.getSeconds()).padStart(2, '0');

// to put numerical-clock
numericalClockClassDivSelect.innerHTML = hour + ":" + minutes + ":" + seconds;

// start numerical-clock
setInterval(() => {

    // get hour && minutes && seconds
    currentDate = new Date();

    hour = currentDate.getHours()
    minutes = String(currentDate.getMinutes()).padStart(2, '0') 
    seconds = String(currentDate.getSeconds()).padStart(2, '0');

    // to put numerical-clock
    numericalClockClassDivSelect.innerHTML = hour + ":" + minutes + ":" + seconds;
}, 1000);