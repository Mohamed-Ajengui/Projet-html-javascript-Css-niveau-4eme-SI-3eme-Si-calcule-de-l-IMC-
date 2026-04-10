function verif() {
  let cin = document.getElementById("cin").value;
  let Nom = document.getElementById("name").value;
  let adr = document.getElementById("adr").value;
  let cp = document.getElementById("cp").value;
  let rad = document.getElementsByName("1");
  let select = document.getElementById("select").selectedIndex;
  let ercin = document.getElementById("ercin");
  let ernom = document.getElementById("ernom");
  let eradr = document.getElementById("eradr");
  let ercp = document.getElementById("ercp");
  let errad = document.getElementById("errad");
  let erselect = document.getElementById("erselect");

  if (cin.length != 8 || !estnum(cin)) {
    ercin.innerHTML = "veuillez verifier votre CIN";
    return false;
  }
  if (Nom.length < 10 || Nom.length > 100 || !estnom(Nom)) {
    ernom.innerHTML = "veuillez verifier votre Nom et Prenom";
    return false;
  }
  if (adr.length < 10 || adr.length > 100) {
    eradr.innerHTML = "veuillez verifier votre Adress";
    return false;
  }
  if (cp.length != 4 || !estnum2(cp)) {
    ercp.innerHTML = "veuillez verifier votre Adress";
    return false;
  }
  if (rad[0].checked == false && rad[1].checked == false) {
    errad.innerHTML = "veuillez choissir une option";
    return false;
  }
  if (select == 0) {
    erselect.innerHTML = "veuillez choissir un transporteur";
    return false;
  }
}
function estnum(ch = "") {
  test = true;
  d = "0123456789";
  if (ch[0] != "0" && ch[0] != "1") {
    test = false;
  }
  for (let i = 0; i < ch.length; i++) {
    if (d.indexOf(ch[i]) == -1) {
      test = false;
    }
  }
  return test;
}
function estnom(nom = "") {
  nom = nom.toUpperCase();
  d = "AZERTYUIOPQSDFGHJKLMWXCVBN ";
  test = true;
  for (let i = 0; i < nom.length; i++) {
    if (d.indexOf(nom[i]) == -1) {
      test = false;
    }
  }
  return test;
}
function estnum2(ch = "") {
  test = true;
  d = "0123456789";
  for (let i = 0; i < ch.length; i++) {
    if (d.indexOf(ch[i]) == -1) {
      test = false;
    }
  }
  return test;
}
