//This is a regular TS File, which is not a component.

export default interface ProductType{
    title: string;
    price: number;
}

export interface Comment {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}