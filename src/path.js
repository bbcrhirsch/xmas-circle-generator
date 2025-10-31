export default function Path(x, y, A, Rec){        
    const recX = Rec[x] //who are the valid recipents for x
    const intersection = recX.filter(item => A.includes(item)) //the possible next steps in the path
    //BASE CASES
     if (A.length===0 && x===y){return [x]} //no names but one
        else if (A.length===0 && recX.includes(y)) {return [x,y]} //can go from x to y, no names left
        else if (A.length===0 && !recX.includes(y)){return null} //cant go from x to y, no names left 
        else if (intersection.length === 0) {return null} //names left but not valid recipients
        else
         {
            const randomIndex = Math.floor(Math.random() * intersection.length); 
            const z = intersection[randomIndex] //pick a random name from the valid names left in between
            const AMinusZ = A.filter(item=>item!==z) //take the one you picked out of the in between list
            const subPath = Path(z, y, AMinusZ, Rec)
            if (subPath){return [x, ...subPath]} //call function recursively to see if there is a path from z to y.
            else {
                const RecPrime = structuredClone(Rec)
                RecPrime[x] = RecPrime[x].filter(name=>name!==z)
                const altPath = Path(x, y, A, RecPrime)
                if(altPath){return altPath} 
                else {return null} //if not, go one step back ie. back to x to y but this time dont have z as an option.
            }     
        }
}