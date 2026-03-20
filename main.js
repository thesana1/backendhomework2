import fetch from 'node-fetch';
import fs from 'fs/promises'
import moment from 'moment'

const res = await fetch("https://dummyjson.com/recipes")
const data = await res.json()


const mapped = data.recipes.map((recipe) => {
    return {
        name: recipe.name,
        ingredients: recipe.ingredients,
        preptime: recipe.prepTimeMinutes,
        rating: recipe.rating
    }
})
    await fs.writeFile("recipes.json", JSON.stringify(mapped))

    console.log(mapped)



const res1 = await fetch("https://dummyjson.com/users")
const data1 = await res1.json()

const mapped1 = data1.users.map((users) => {
    return{
        id: users.id,
        Fullname: users.firstName + " " + users.lastName,
        email: users.email,
        birthDate: moment(users.birthDate).format("DD-MM-YYYY"),
        country: users.address.country
    }

})

await fs.writeFile("users.json", JSON.stringify(mapped1))


console.log(mapped1)


const res2 = await fetch("https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League")
const data2 = await res2.json()

const mapped2 = data2.teams.map((team) => {
    return {
        id: team.idTeam,
        name: team.strTeam,
        founded: team.intFormedYear,
        stadium: team.strStadium,
        stadiumCapacity: team.intStadiumCapacity,
        city: team.strLocation,
    }
})

await fs.writeFile("teams.json", JSON.stringify(mapped2))
console.log(mapped2)