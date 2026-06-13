function getAirportCode(text){

    const match = text.match(/\((.*?)\)/);

    if(match){
        return match[1];
    }

    return text;
}

function searchFlight(){

    const from =
    getAirportCode(
        document.getElementById("fromAirport").value
    );

    const to =
    getAirportCode(
        document.getElementById("toAirport").value
    );

    let seatClass =
    document.querySelector(
        'input[name="trip"]:checked'
    ).value;

    if(seatClass === "Phổ thông"){
        seatClass = "PhoThong";
    }

    if(seatClass === "Thương gia"){
        seatClass = "ThuongGia";
    }

    localStorage.setItem("fromAirport", from);
    localStorage.setItem("toAirport", to);
    localStorage.setItem("seatClass", seatClass);

    window.location.href = "booking.html";
}