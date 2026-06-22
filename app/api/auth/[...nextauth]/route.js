import NextAuth from "next-auth";
// import AppleProvider from "next-auth/providers/apple";
// import FacebookProvider from "next-auth/providers/facebook";
// import GoogleProvider from "next-auth/providers/google";
// import EmailProvider from "next-auth/providers/email";
import GithubProvider from "next-auth/providers/github";

export const authoptions= NextAuth({
    providers:[
       GithubProvider({
            clientId:process.env.GITHUB_ID,
            clientSecret:process.env.GITHUB_SECRET
        }),
        // FacebookProvider({
        //     clientId:process.env.FACEBOOK_ID,
        //     clientSecret:process.env.FACEBOOK_SECRET
        // }),
        // AppleProvider({
        //     clientId:process.env.APPLE_ID,
        //     clientSecret:process.env.APPLE_SECRET
        // }),
        // GoogleProvider({
        //     clientId:process.env.GOOGLE_ID,
        //     clientSecret:process.env.GOOGLE_SECRET
        // }),
        // EmailProvider({
        //     clientId:process.env.EMAIL_ID,
        //     clientSecret:process.env.EMAIL_SECRET
        // }),
    ]
})
export {authoptions as GET ,authoptions as POST}