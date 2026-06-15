const siteName =document.getElementById("siteName");
const siteLink =document.getElementById("siteLink");
const btnAdd=document.getElementById("btnAdd");
const btnDelete=document.getElementById("btnDelete");
const alertName=document.getElementById("alertName");
const alertLink=document.getElementById("alertLink");
const successAlert=document.getElementById("successAlert");

let siteList =[];
if( localStorage.getItem('siteList')!= null){
    siteList = JSON.parse(localStorage.getItem('siteList'));
    displaySite();
}
function addSite(){
   if(validateSiteName() ==true && validateSiteLink() == true){
     var site={
        name:siteName.value,
        link:siteLink.value
    }
    siteList.push(site);
    localStorage.setItem('siteList',JSON.stringify(siteList));
    displaySite();
    siteName.value='';
    siteLink.value='';
    successAlert.classList.remove('d-none');
    successAlert.style.color='green';
   } 
}
btnAdd.addEventListener('click',function(){
    addSite();
});
function displaySite(){
    list= ``;
    for (let i = 0; i < siteList.length; i++) {
        list += `
           <tr>
                        <td>${i}</td>
                        <td>${siteList[i].name}</td>
                        <td><a href="${siteList[i].link}" class="btn btn-info" target="_blank"><i class="fa-solid fa-eye me-2"></i>Visit</a></td>
                        <td><button class="btn btn-danger" onclick="deleteSite(${i})"><i class="fa-solid fa-trash me-2"></i>Delete</button></td>
                    </tr>
        
        ` 
    }
    document.getElementById('tableBody').innerHTML=list;
}
function deleteSite(index){
    siteList.splice(index,1);
    localStorage.setItem('siteList',JSON.stringify(siteList));
    displaySite();

}
function validateSiteName(){
    let nameRegex=/^[A-Za-z]{3,}$/;
    let textName=siteName.value;
    if(nameRegex.test(textName)){
        siteName.classList.add('is-vaild');
        siteName.classList.remove('is-invalid');
        alertName.classList.add('d-none')
        return true;
    }
    else{
        siteName.classList.add('is-invalid');
        siteName.classList.remove('is-valid');
        alertName.classList.remove('d-none')
        return false;
    }
}
siteName.addEventListener('input',function(){
    validateSiteName();
    successAlert.classList.add('d-none');
})
function validateSiteLink(){
    let linkRegex=/^(https:\/\/)?(www\.)?[A-Za-z0-9_\.]{1,}\.[a-z]{3}\/{0,1}$/;
    let textlink=siteLink.value;
    if(linkRegex.test(textlink)){
        siteLink.classList.add('is-vaild');
        siteLink.classList.remove('is-invalid');
        alertLink.classList.add('d-none')
        return true;
    }
    else{
        siteLink.classList.add('is-invalid');
        siteLink.classList.remove('is-valid');
        alertLink.classList.remove('d-none')
        return false;
    }
}
siteLink.addEventListener('input',function(){
    validateSiteLink();
    successAlert.classList.add('d-none');
})
