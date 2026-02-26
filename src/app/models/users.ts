export interface Iuser {
    username: string
    userId: string
    userRole: string
    profileDiscription: string
    profileImg: string;
    skill: string[]
    experienceYears: string
    isactive: boolean
    address: Address
}
export interface Address {
    current: Current
    permanent: Permanent
}
export interface Current {
    country: string
    state: String
    city: string
    zipcode: string
}
export interface Permanent {
    country: string
    state: String
    city: string
    zipcode: string
}
export interface Icountry {
    name: string
}