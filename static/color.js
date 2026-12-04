const oletusVarit = [
  "#DB2626",
  "#E88425",
  "#EDD93F",
  "#68BF41",
  "#4695B8",
  "#543F9E"
];

function lataaVarit(){
    const tallennus = localStorage.getItem("värit");
    if (!tallennus){
        return [...oletusVarit];
    }
    const merkkijono = JSON.parse(tallennus);
    return merkkijono;
}

function tallennaVarit(variLista){
    localStorage.setItem("värit", JSON.stringify(variLista));
}

function resetBoxColors() {
    localStorage.removeItem("värit");
    return [...oletusVarit];
}