function getFirstElement<T>(arr:T[]):T | undefined{
    return arr[0];
}

getFirstElement<string>(["abs","fdsfsdf"]);
getFirstElement<string>(["a","b","c"]);
getFirstElement<number>([0,1,2,3])


interface ApiResponse<T>{
    status : number,
    data: T[]
}



//res.json(response:ApiResponse<Blog>)


// HashMap<string, number> map = new HashMap<>();
