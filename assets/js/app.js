const cl = console.log;


const formId = document.getElementById("formId");
const idBody = document.getElementById("idBody");
const fname = document.getElementById("nameId");
const lname = document.getElementById("lnameId");
const gmail = document.getElementById("gmailId");
const contact = document.getElementById("contactId");
const subMitBtn = document.getElementById("subMitBtn");
const upDateBtn = document.getElementById("upDateBtn");

let todoArr = [
 {fname: 'shivdas', lname: 'patil', gmail: 'shivdaspatil@gmail.com', contact: '2569874522', stId: '9efe1daf-7a59-4cbb-8120-62988bab8022'},
 {fname: 'rohan', lname: 'patil', gmail: 'rohanpatil@gmail.com', contact: '9607250869', stId: '9dfbf711-bcb0-4ace-81fd-6bbfefd13b40'}
];

const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}



const creatTable = (arr) => {
  let result = "";

  arr.forEach((t, i) => {
    result += `<tr id="${t.stId}">
                            <td>${i + 1}</td>
                            <td>${t.fname}</td>
                            <td>${t.lname}</td>
                            <td>${t.gmail}</td>
                            <td>${t.contact}</td>
                            <td><i class="fa-solid fa-pen-to-square text-success" onclick="onUpdate(this)"></i></td>
                            <td><i class="fa-solid fa-trash-can text-danger"onclick="onRemove(this)"></i></td>
                        </tr>`
  })
  idBody.innerHTML = result;
}
creatTable(todoArr);

  let EDIT_ID;

const onUpdate = (ele) => {
 EDIT_ID = ele.closest("tr").id;
  cl(EDIT_ID)

  let EDIT_OBJ = todoArr.find(S =>{
    return S.stId === EDIT_ID;
  })

 fname.value = EDIT_OBJ.fname;
 lname.value = EDIT_OBJ.lname;
 gmail.value = EDIT_OBJ.gmail;
 contact.value = EDIT_OBJ.contact;

  upDateBtn.classList.remove("d-none");
  subMitBtn.classList.add("d-none");
  
}

const oneventUpdateHand = () =>{

  let UPDATE_ID = EDIT_ID;

  let OBJstu = {
    fname:fname.value,
    lname :lname.value,
    gmail :gmail.value,
    contact :contact.value,
     stId:UPDATE_ID
  }

   formId.reset();

   let findIndexS = todoArr.findIndex(stu => stu.id === UPDATE_ID);

   todoArr[findIndexS] = OBJstu;

   let Tr = document.getElementById(UPDATE_ID);

   let Fname = document.querySelector(`tr[id="${UPDATE_ID}"] td:nth-child(2)`);
    Fname.innerHTML = OBJstu.fname;

    let Lname = document.querySelector(`tr[id="${UPDATE_ID}"] td:nth-child(3)`);
    Lname.innerHTML = OBJstu.lname;

    let Gmail = document.querySelector(`tr[id="${UPDATE_ID}"] td:nth-child(4)`);
    Gmail.innerHTML = OBJstu.gmail;

     let Contact = document.querySelector(`tr[id="${UPDATE_ID}"] td:nth-child(5)`);
    Contact.innerHTML = OBJstu.contact;

    upDateBtn.classList.add("d-none");
     subMitBtn.classList.remove("d-none");

}


const onRemove = (ele) => {

  let getConform = confirm(`you are sure, delete the student data`)

  if (getConform === true) {
    let REMOVE_ID = ele.closest("tr").id;
    cl(REMOVE_ID);

    let getIndex = todoArr.findIndex(T => {
      return T.stId === REMOVE_ID;

    })

    cl(getIndex);

    todoArr.splice(getIndex, 1);
    ele.closest("tr").remove();
  }
}

const oneventHand = (eve) => {
  cl(eve.preventDefault());

  let OBJ = {
    fname: fname.value,
    lname: lname.value,
    gmail: gmail.value,
    contact: contact.value,
    stId: uuid()
  }
  cl(OBJ);
  formId.reset();

  todoArr.push(OBJ);

  creatTable(todoArr);
}



upDateBtn.addEventListener("click", oneventUpdateHand);
formId.addEventListener("submit", oneventHand);
