cl=console.log;


let blogFormControl=document.getElementById('blogForm')
let blogContainer=document.getElementById('blogContainer');
let contentControl=document.getElementById('content');
let titleControl=document.getElementById('title')
let loader=document.getElementById('loader');
let userIdControl=document.getElementById('userId');
let addPost=document.getElementById('addPost');
let updatePost=document.getElementById('updatePost');



let BASE_URL='https://async-await-biog-task-default-rtdb.firebaseio.com';
let POST_URL=`${BASE_URL}/blogA.json`;

function toggleSpinner(flag){
    if(flag){
        loader.classList.remove('d-none')
    }else{
        loader.classList.add('d-none')
    }
        
    
}

function snackbar(title,icon){
    Swal.fire({
        title,
        icon,
        timer:2500
    })
}

const createCards=arr=>{
    let res4=arr.map(p=>{
        return`
            <div class="card mb-3 shadow rounded" id='${p.id}'>
                <div class="card-header">
                    <h3>${p.title}</h3>
                </div>
                    <div class="card-body">
                        <p class="m-0">${p.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn-sm btn-outline-primary"onclick="onEdit(this)">Edit</button>
                        <button class="btn-sm btn-outline-danger"onclick="onRemove(this)">Remove</button>
                    </div> 
                   
            </div>`


    }).join('')
    blogContainer.innerHTML=res4;
}


function blogObjArr(obj){
    let blogsArr=[]
        for(const key in obj){
        obj[key].id=key
        blogsArr.push(obj[key]);

    }

    return blogsArr
}

toggleSpinner(true)
function fetchCards(){
    fetch(POST_URL)
    .then(res=>res.json())
    .then(data=>{
       let blogArr= blogObjArr(data)
       createCards(blogArr)
    }).catch(err=>snackbar(err,'error'))
    .finally(()=>{
        toggleSpinner()
    })
}
fetchCards()

const onFetchBlogs=(eve)=>{
    eve.preventDefault()

    //creat post obj
    let POST_OBJ={
        title:titleControl.value,
        content:contentControl.value,
        userId:userIdControl.value
    }
    cl(POST_OBJ)

    //api call
    fetch(POST_URL,{
        method:'POST',
        body:JSON.stringify(POST_OBJ),
        headers:{
            Auth:"Token From LS",
            "Content-Type":"application/json"
        }
    }).then(res=>res.json())
    .then(data=>{
        cl(data)
        let card=document.createElement('div')
        card.id=data.name;
        card.className='card mb-3 shadow rounded'
        card.innerHTML=
        `
                <div class="card-header">
                    <h3>${POST_OBJ.title}</h3>
                </div>
                    <div class="card-body">
                        <p class="m-0">${POST_OBJ.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn-sm btn-outline-primary"onclick="onEdit(this)">Edit</button>
                        <button class="btn-sm btn-outline-danger"onclick="onRemove(this)">Remove</button>
                    </div> 
                   
            
        
        `
        blogContainer.append(card)
        blogFormControl.reset()
        snackbar(`post created successFully!!!`,'success')
    }).catch(err=>snackbar(err,'error'))
    .finally(()=>{
        toggleSpinner()
    })



    

}

function onEdit(ele){
    let EDIT_ID=ele.closest('.card').id;
    cl(EDIT_ID)

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let EDIT_URL=`${BASE_URL}/blogA/${EDIT_ID}.json`;
    cl(EDIT_URL)

    //API CALL
    fetch(EDIT_URL,{
        method:"GET",
        headers:{
            Auth:"Token From Ls",
            "Content-Type":"application/json"
        }

    }).then(res=>res.json())
    .then(data=>{
        cl(data)
        titleControl.value=data.title,
        contentControl.value=data.content,
        userIdControl.value=data.userId

        

        addPost.classList.add('d-none');
        updatePost.classList.remove('d-none')

        window.scrollTo(0, 0);

       
    }).catch(err=>{
        cl(err,'error')
    })
    .finally(()=>{
        toggleSpinner()
    })



}


const onUpdatePost=(eve)=>{
    let UPDATE_ID=localStorage.getItem('EDIT_ID')
    cl(UPDATE_ID)

    let UPDATE_URL=`${BASE_URL}/blogA/${UPDATE_ID}.json`;
    cl(UPDATE_URL)

    let UPDATE_OBJ={
        title:titleControl.value,
        content:contentControl.value,
        userId:userIdControl.value
    }
    cl(UPDATE_OBJ)

    fetch(UPDATE_URL,{
        method:"PATCH",
        body:JSON.stringify(UPDATE_OBJ),
        headers:{
            Auth:'Token From LS',
            'Content-Type':"application/json"
        }
    }).then(res=>res.json())
    .then(data=>{
        cl(data)

        let cardElement=document.getElementById(UPDATE_ID)
        if(cardElement){
            cardElement.querySelector('.card-header h3').innerText=UPDATE_OBJ.title;
            cardElement.querySelector('.card-body p').innerText=UPDATE_OBJ.content;

            blogForm.reset();

            addPost.classList.remove('d-none');
            updatePost.classList.add('d-none');
            snackbar('Post Updated SuccessFully!!!','success')
        }
    }).catch(err=>{
        cl(err,'error')
    }).finally(()=>{
        toggleSpinner()
    })
}
function onRemove(eve){
Swal.fire({
  title: "Do you want to delete this item?",
  showCancelButton: true,
  confirmButtonText: "Delete",
}).then((result) => {
  if (result.isConfirmed){
    let REMOVE_ID=eve.closest('.card').id;
    cl(REMOVE_ID)

    let REMOVE_URL=`${BASE_URL}/blogA/${REMOVE_ID}.json`;
    cl(REMOVE_URL);


  toggleSpinner(true)  
    fetch(REMOVE_URL,{
      method:'DELETE',
      headers:{
        Auth:'Token From LS',
        'Content-Type':'application/json'
      }
    }).then(res=>res.json())
    .then(data=>{
        cl(data)

        eve.closest('.card').remove()
        snackbar(`The item with this ${REMOVE_ID} removed SuccessFully!!!`)
    }).catch(err=>{
        cl(err,'error')
    }).finally(()=>{
        toggleSpinner()
    })


  }
});

}

     




updatePost.addEventListener('click',onUpdatePost)
blogForm.addEventListener('submit',onFetchBlogs);
