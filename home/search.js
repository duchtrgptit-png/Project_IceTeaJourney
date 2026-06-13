function timChuyenBay(){

    const sanBayDi =
    document.getElementById("sanBayDi").value;

    const sanBayDen =
    document.getElementById("sanBayDen").value;

    const hangVe =
    document.querySelector(
        'input[name="hangVe"]:checked'
    ).value;

    localStorage.setItem(
        "sanBayDi",
        sanBayDi
    );

    localStorage.setItem(
        "sanBayDen",
        sanBayDen
    );

    localStorage.setItem(
        "hangVe",
        hangVe
    );

    window.location.href =
    "booking.html";
}