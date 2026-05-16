
let data = [
    {nom : "Ali", cc : [14, 9, 11], efm : 12},
    {nom : "Soumia", cc : [11, 19, 14], efm : 11},
    {nom : "Tarik", cc : [4, 9, 11], efm : 7}
]

function afficher(){

    let txt = ""
    let total = 0
    let nbrV = 0
    data.forEach(function (stg, i){

        stg.moy = ((stg.cc[0]+stg.cc[1]+stg.cc[2])/3)*0.33 + stg.efm*0.67
        total +=  stg.moy 

        if(stg.moy>=10){
            nbrV++
        }
         
        txt += `
            <tr>
                <td>${stg.nom}</td>
                <td>${stg.cc[0]}</td>
                <td>${stg.cc[1]}</td>
                <td>${stg.cc[2]}</td>
                <td>${stg.efm}</td>
                <td>${stg.moy.toFixed(2)}</td>
                <td>${stg.moy >= 10? "V":"NV"}</td>
                <td>
                    <button onclick="supprimerStagiaire(${i})">Supprimer</button>
                    <button onclick="modifierStagiaire(${i})">modifier</button>
                </td>
            </tr>
        `
    })

    document.getElementById("tableBody").innerHTML = txt


    let nbrStg = data.length
    let moyenneClasse = total/nbrStg
    let pr = (nbrV/nbrStg)*100
    document.getElementById("statistique").innerHTML = `
        <p>Nbr Stagiaire : ${nbrStg}</p>
        <p>Moyenne Classe : ${moyenneClasse.toFixed(2)}</p>
        <p>Nbr Stagiaire Validé : ${nbrV}</p>
        <p>Nbr Stagiaire Non Validé : ${nbrStg-nbrV}</p>
        <p>Pourcentage de réussite : ${pr.toFixed(2)}%</p>
    `
}
afficher()
console.log(data);


function ajouterStagiaire(){
    let nom = document.getElementById("nom").value
    let cc1 = Number(document.getElementById("cc1").value)
    let cc2 = Number(document.getElementById("cc2").value)
    let cc3 = Number(document.getElementById("cc3").value)
    let efm = Number(document.getElementById("efm").value)

    data.push({
        nom,
        cc : [cc1, cc2, cc3],
        efm
    })
    afficher()

    document.getElementById('nom').value = '';
    document.getElementById('cc1').value = '';
    document.getElementById('cc2').value = '';
    document.getElementById('cc3').value = '';
    document.getElementById('efm').value = '';
}

let supprimerStagiaire = (idx)=>{
    data.splice(idx, 1)
    afficher()
}


let add = document.getElementById("add")
let update = document.getElementById("update")
let pos

function modifierStagiaire(idx){
    add.style.display = "none"
    update.style.display = "inline"
    pos = idx

    document.getElementById("nom").value = data[idx].nom
    document.getElementById("cc1").value = data[idx].cc[0]
    document.getElementById("cc2").value = data[idx].cc[1]
    document.getElementById("cc3").value = data[idx].cc[2]
    document.getElementById("efm").value = data[idx].efm
}

function confirmer(){
    add.style.display = "inline"
    update.style.display = "none"

    data[pos].nom = document.getElementById("nom").value
    data[pos].cc[0] = Number(document.getElementById("cc1").value)
    data[pos].cc[1] = Number(document.getElementById("cc2").value)
    data[pos].cc[2] = Number(document.getElementById("cc3").value)
    data[pos].efm = Number(document.getElementById("efm").value)

    afficher()
}