let oblicz = document.querySelector("#oblicz");
let historia = '';

function glowna()
{
    let a = parseFloat(document.querySelector("#a").value);
    let b = parseFloat(document.querySelector("#b").value);
    let wybor = document.querySelector("#funkcje").value;
    let w;
    let his = document.querySelector("#his");
    
    his.setAttribute("value", historia)

    if(!isNaN(a) && !isNaN(b)) {
        if(wybor=='+') {w = dodawanie(a, b);}
        else if(wybor=='-') {w = odejmowanie(a, b);}
        else if(wybor=='*') {w = mnozenie(a, b);}
        else if(wybor=='/') {w = dzielenie(a, b);}
        else if(wybor=='^') {w = potegowanie(a, b);}
    } else {
        w = "Uzupełnij wszystkie pola!"
    }

    let wynik = document.querySelector("#wynik");
    wynik.setAttribute("value", w);
    if(!isNaN(parseFloat(w))) {
    historia = a + wybor + b + '=' + w
    }
}

function dodawanie(a, b){
    let suma = parseFloat(a)+parseFloat(b);
    return suma;
}
function odejmowanie(a, b){
    let roznica = parseFloat(a)-parseFloat(b);
    return roznica;
}
function mnozenie(a, b){
    let iloczyn = parseFloat(a)*parseFloat(b);
    return iloczyn;
}
function dzielenie(a, b){
    let iloraz
    if(b!=0) {
        iloraz = parseFloat(a)/parseFloat(b);
    } else {
        iloraz = "Nie można dzielić przez 0!"
    }
    return iloraz;
}
function potegowanie(a, b){
    let iloczynp = parseFloat(a)**parseFloat(b);
    return iloczynp;
}

oblicz.addEventListener("click", glowna)