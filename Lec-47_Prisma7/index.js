import "dotenv/config";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({ adapter });

//start from here after brake
// async function addUser(name,email){
//     let newUser= await prisma.user.create({
//         data:{
//             name:name,
//             email:email
//         }
//     })
//     return newUser;

// }
// addUser("Kartik","Kartik@gmail.com")
// .then((user)=>{
//     console.log("User added:",user);
// })

// async function addBlog(title,body){
//     let newBlog = await prisma.blog.create({
//         data:{
//             title:title,
//             body:body
//         }
//     })
//     return newBlog
// }

// addBlog("New Blog","this is my new blog")
// .then((blog)=>console.log(blog))
// .catch((err)=>console.log(err));

async function readAllBlogs() {
    let allblogs = await prisma.blog.findMany();
    return allblogs;
    
}
// readAllBlogs()
// .then((blogs)=>console.log(blogs))
// .catch((err)=>console.log(err));

async function getBlog(id){
    let blog = await prisma.blog.findUnique({
        where:{
            id:id
        }
    })
    return blog;
}
getBlog(1)
.then((blog)=>console.log(blog))
.catch((err)=>console.log(err))