import { prisma } from "./lib/prisma";

async function run() {
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: "alamin",
    //         email: "alaminislamdev@gmail.com"
    //     }
    // })
    // console.log("created user", createUser)

    //!create post for user id = 1

    // const createPost = await prisma.post.create({
    //     data: {
    //         title: "this is a title",
    //         content: "this is a big content",
    //         authorId : 1
    //     }

    // })

    // console.log("created post : ", createPost)


    //!post creation

    // const createProfile = await prisma.profile.create({
    //     data: {
    //         bio: "web dev unemployed",
    //         userId: 1
    //     }
    // })


    // console.log("created profile",createProfile)

    //?retrive all data
    // const users = await prisma.user.findMany({
    //     include: {
    //         posts: true,
    //         profile: true
    //     }
    // });
    // console.dir(users, {depth: Infinity})


    //* update
    // const updateProfile = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         bio: "employed developer"
    //     }
    // })

    // console.log("updated user: ", updateProfile)

    //! delete user

    // const deleteUser = await prisma.user.delete({
    //     where : {
    //         id : 2
    //     }
    // })

    // console.log(deleteUser)

    //!find single data
    // const getUserDataById = await prisma.user.findUnique({
    //     where: {
    //         id: 2
    //     },
    //     include: {
    //         posts: true,
    //         profile: true
    //     }
    // })

    // console.log(getUserDataById)


    //!upsert
    const upsertUser = await prisma.user.upsert({
        where: {
            email : "rahat@gmail.com"
        },
        update: {
            name: "Rahat"
        },
        create: {
            name: "Rahat",
            email: "rahat@gmail.com"
        }
    })
    console.log(upsertUser)
}

run()