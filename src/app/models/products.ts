export interface Iproduct{
    prodid:string;
    name:string;
    status:'In-progress' | 'Dispatched' | 'Dilivered'
    canreturn:number
}