const express = require("express");
const app=express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));
var users=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "img":"john.png"
    },
    {
        "id":2,
        "name":"Jane Doe",
        "gender":"Female",
        "img":"jane.png"
    }
]
var nextId=3;
function findIndex(id){
    for(var i=0;i<users.length;i++)
    {
        if(users[i].id===id)
        {
            return i;
        }
    }
    return -1;
    
}
app.get("/api/users",function(req,res){
    return res.json(users);
})
app.get("/api/users/randomuser",function(req,res){
        if(users.length===0)
        {
            return res.status(404).json({
                "message":"no users found"
            })
        }
        var randomIndex=Math.floor(Math.random()*users.length);
        return res.json(users[randomIndex]);
    })
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1)
    {
        res.status(404).json({
            "message":"user not found with id: "+id
        });
    }
    return res.json(users[index]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name||!req.body.gender)
    {
        return res.status(400).json({
            "message":"name and gender are required"
        });
    }
    var newUser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "img":req.body.img||"default.png"
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"new user has been created",
        "createduser":newUser
    })
})
app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1)
    {
        return res.status(404).json({
            "message":"user not found with id:"+id
        });
    }
    if(req.body.name)
    {
        users[index].name=req.body.name;
    }
    if(req.body.gender)
    {
        users[index].gender=req.body.gender;
    }
    if(req.body.img)
    {
        users[index].img=req.body.img;
    }
    return res.status(200).json({
        "message":"user updated successfully",
        "updateduser":users[index]
    });
})
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1){
        return res.status(404).json({
            "message":"user not found with id:"+id
        });
    }
    users.splice(index,2);
    res.status(200).json({
        "message":"user deleted successfully"
    })
        })
    
app.listen(port,function(){
    console.log("server is running on : http://localhost:" + port);
})

    

