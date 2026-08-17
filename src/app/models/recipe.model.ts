export interface Ingredients{
    
    ingredientName:string,
    quantity:number,
    unit:string
    
}
export interface Recipe{
    
    id:number,
    recipeName:string,
    serving:number,
    cookTime:number,
    ingredients:Ingredients[],
    steps:string[]

}