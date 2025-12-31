function fetch(){
    return new Promise((resolve, reject) => {
        setTimeout(()=> {
                resolve({name: 'cool' , url: 'https://chaicode.com'})
        }, 3000);
    })
}

function blogdata(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("post data fetched!!")
        }, 2000);
    })
}

function commentdata(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("comment data fetched!!")
        }, 3000);
    
    })
}

async function get(){
    try{
        console.log("fetching user data...");
        // const fetcheddData = await fetch()
        // const post = await blogdata()
        // const comment = await commentdata()
        const [fetchedData , post , comment] = await Promise.all([fetch() , blogdata() , commentdata()])
        console.log("fetched data : " , fetchedData);
        console.log("post data: " , post)
        console.log("comment data: " , comment)
        
    } catch (error){
        console.log("error fetching", error);
    }
}

get();