const morgan= require("morgan");
const helmet= require('helmet'); 
const Joi= require('joi');
const express= require('express'); 
const app= express(); 


app.use(express.json());
app.use(express.urlencoded());
app.use(express.static('public')); 
app.use(helmet());




if(app.get('env')==='development')
{ 
  app.use(morgan('tiny'));
  console.log('Morgan enabled...'); 
}


const genres= [  
   {id:1, name:"Action"}, 
   {id:2, name:"Comedy"}, 
   {id:3, name: "Thriller"}   
]


app.get('/', (req,res)=> res.send('Hello World')); 

app.get('/api/genres', (req,res)=> res.send(genres)); 

app.post('/api/genres', (req, res) =>  { 
  
  const  {error} = validateGenre(req.body)
  if(error) return res.status(400).send(error.details[0].message);

  const genre= { 
    id: genres.length+1, 
    name: req.body.name}


    genres.push(genre); 
    res.status(201).send(genre); 
})



app.get('/api/genres/:id', (req, res) => { 

  const found_genre= genres.find(g => g.id===parseInt(req.params.id))
  if(!found_genre) return res.status(404).send("Genre Doesn't exist")

  res.send(found_genre); 
} )




app.put('/api/genres/:id', (req,res)=>  {
   
  const  {error} = validateGenre(req.body)
  if(error) return res.status(400).send(error.details[0].message);
  
  const found_genre= genres.find( g=> g.id ===parseInt(req.params.id));   
  if(!found_genre) return res.status(404).send("Genre was not found")

  found_genre.name=req.body.name 

  res.send(found_genre); 

})






app.delete('/api/genres/:id', (req, res)=>  { 

  const found_genre= genres.find( g=> g.id ===parseInt(req.params.id)); 
  if(!found_genre) return  res.status(404).send("Genre was not found")

   const index= genres.indexOf(found_genre); 

   genres.splice(index,1); 

   res.send(found_genre); 

})



function validateGenre(genre) { 
    const schema = Joi.object({
    name: Joi.string().min(3).required()
  });
  
  return schema.validate(genre, { abortEarly: true, stripUnknown: true });
}






app.listen(3000, "0.0.0.0", ()=> console.log("Starting at port 3000")); 



