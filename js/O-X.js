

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



    if (contentText != "") {

        let allArray = [];

        if (contentText == "O") {
            arrayO.push(index + 1);
            console.log("arrayO = " + arrayO);
            allArray = arrayO;
        } else {
            arrayX.push(index + 1);
            console.log("arrayX = " + arrayX);

            allArray = arrayX;
        }



        console.log("all Rray ------------- " + allArray);

        if (allArray.length >= 3) {

            console.log("============================  : " + contentText);

            for (let index = 0; index < allArray.length; index++) {



                for (let index2 = index + 1; index2 < allArray.length; index2++) {



                    let sonNatija = Math.ceil((allArray[index] + allArray[index2]) / 2);

                    console.log(allArray);
                    console.log(sonNatija - 1);

                    if (cols[sonNatija - 1].textContent == contentText) {


                        console.log(allArray[index], allArray[index2], sonNatija, contentText);




                        if (answerLogic(allArray[index], allArray[index2], sonNatija, contentText)) {

                            console.log("udalading **************************");
                        } else {
                            console.log("bolmadi iiiiiiiiiiiii");
                        }
                    } else {
                        console.log("hato!");
                    }







                }

            }

        }



    } else {

    }



};


function answerLogic(index1, index2, index3, T) {

    let arryIndex = [index1, index2, index3];

    let arrey = [[], [], []];


    for (let i = 0; i < 3; i++) {


        if (arryIndex[i] >= 1 && arryIndex[i] <= 3) {
            arrey[i].push(arryIndex[i]);
        }

        if (arryIndex[i] >= 4 && arryIndex[i] <= 6) {
            arrey[i].push(arryIndex[i]);
        }
        if (arryIndex[i] >= 7 && arryIndex[i] <= 9) {
            arrey[i].push(arryIndex[i]);
        }
    }


    let count = 0;

    for (let i = 0; i < 3; i++) {

        console.log(arrey[i].length );
        
        if (arrey[i].length == 3) {
            return true;
        }


        if (arrey[i].length == 1) {
            count++;
            console.log(count + "   count");
        }

    }

    console.log(count + "             ----------------------");


    return count == 3 ? true : false;


}




