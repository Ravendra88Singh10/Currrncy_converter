const url = "https://api.thecatapi.com/v1/images/0XYvRd7oD";


const getFacts = async()=>{
    let response = await fetch(url);
    console.log(response);
    let data = await response.json();
    console.log(data);
    console.log(data[0]);
}