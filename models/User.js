const mongooes=require("mongoose");
const userSchema=new mongooes.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String,
    role:{
        type:String,
        enum:["viewer","analyst","admin"],
        default:"viewer"
    },
    isActive:{type:Boolean,default:true}
});

module.exports=mongooes.model("User",userSchema);