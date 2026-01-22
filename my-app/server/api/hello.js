export default defineEventHandler((event) =>{
    return{
        massegse: "Hello World from Nuxt 3 Server API",
        time: new Date().toISOString()
    
    }
})