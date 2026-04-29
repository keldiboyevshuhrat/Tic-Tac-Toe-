

let oVSx_1 = confirm("O lik oyinni boshlashiga rozimisiz ?  ");
// console.log(count);

let cols = document.getElementsByClassName("col-4");

/////   0 lik id

let olik_give_permission = document.getElementById("Olik-give-permission");
let olik_count = document.getElementById("Olik-Count");

//////  x lek id
let arrayX = [];
let arrayO = [];
let xlik_give_permission = document.getElementById("Xlik-give-permission");
let xlik_count = document.getElementById("Xlik-Count");



/// qoshimchalr
let oVSx = "X";

console.log(xlik_give_permission);

if (oVSx_1) {
    olik_give_permission.style.backgroundColor = "green";
    oVSx = "O";
} else {
    xlik_give_permission.style.backgroundColor = "green";
}








for (let index = 0; index < cols.length; index++) {


    cols[index].addEventListener("click", () => {

        if (cols[index].textContent == "") {

            cols[index].textContent = oVSx;
            logic(cols[index].textContent, index);

            if (oVSx == "O") {
                oVSx = "X";
                xlik_give_permission.style.backgroundColor = "green";
                olik_give_permission.style.backgroundColor = "red";


            } else {
                oVSx = "O";
                olik_give_permission.style.backgroundColor = "green";
                xlik_give_permission.style.backgroundColor = "red";
            }
        }




    })




}




function logic(contentText, index) {



    if (contentText == "O") {
        arrayO.push(index + 1);

        if (arrayO.length >= 3) {


            for (let index = 0; index < arrayO.length; index++) {

                for (let index2 = index + 1; index2 < arrayO.length; index2++) {



                    let sonNatija = Math.ceil((arrayO[index] + arrayO[index2]) / 2);


                    console.log(sonNatija);
                    if (cols[sonNatija].textContent == contentText) {
                        console.log("%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%");
                    }







                }

            }

        }



    } else {
        arrayX.push(index + 1);
    }






    console.log(arrayO);
    console.log(arrayX);

};










