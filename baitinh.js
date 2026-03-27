function thaydoi(){
    let theinput = document.getElementsByTagName("input");
    let thep = document.getElementsByTagName("p");
    let thetd = document.getElementsByTagName("td");

    let dongiaIP = Number(thetd[1].innerHTML);
    let dongiaSamsung = Number(thetd[5].innerHTML);
    let dongiaNokia = Number(thetd[9].innerHTML);

    let soluongIP = Number(theinput[0].value) || 0;
    let soluongSamsung = Number(theinput[1].value) || 0;
    let soluongNokia = Number(theinput[2].value) || 0;

    let thanhtienIP = dongiaIP * soluongIP;
    let thanhtienSamsung = dongiaSamsung * soluongSamsung;
    let thanhtienNokia = dongiaNokia * soluongNokia;

    thep[0].innerHTML = thanhtienIP;
    thep[1].innerHTML = thanhtienSamsung;
    thep[2].innerHTML = thanhtienNokia;

    thep[3].innerHTML = thanhtienIP + thanhtienSamsung + thanhtienNokia;
}