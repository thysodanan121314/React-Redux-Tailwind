import { createSlice } from "@reduxjs/toolkit";
const initialState={
    products:[],
    searchTerm:"",
    filteredData:[],
    select:"",
    selectData:[]
    
}
const productSlice=createSlice({
    name:"products",
    initialState,
    reducers:{
        setProduct(state,action){
            state.products=action.payload;
        },
        setSearchTerm(state,action){
            state.searchTerm=action.payload;
            state.filteredData=state.products.filter((product)=>(
                product.name.toLowerCase().includes(state.searchTerm.toLowerCase())
            ))
        },
        // selectBtn(state,action){
        //     state.select=action.payload;
        //     state.selectData=state.products.filter((product)=>(
        //         product.type===state.select
        //     ))
        // },
        selectBtn(state, action) {
            state.select = action.payload;
            if(state.select==="All"){
                state.selectData=state.products;
            }else{

                state.selectData = state.products.filter((product) => product.type === state.select);
            }
        }
        
    }
})
export const {setProduct,setSearchTerm,selectBtn}=productSlice.actions;
export default productSlice.reducer