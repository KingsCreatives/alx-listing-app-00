interface Address{
    state : string,
    city: string,
    country: string
}

interface Offers {
    bed: string,
    shower: string,
    occupants : string
}


export interface PropertyProps{
 name : string,
 address : Address,
 category : string[],
 price : number,
 offers: Offers,
 image: string,
 discount? : string,
 rating : number
}

