import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';


const To_do = () => {

    let [todo , setTodo] = useState("")

    let [showData , setShowData] = useState(()=>{
        let storeValue = localStorage.getItem("todo") 
        return storeValue ? JSON.parse(storeValue) : []
    })

    let [edit , setEdit] = useState(true)

    let [currentEleId , setCurrentEleId] = useState(null)

    let handleTask = () =>{
        if(edit){ 
            setShowData([ ...showData , 
                {
                    id : Date.now() , 
                    task : todo , 
                    complete : false
                }])
        }
        else{
            let updateData = showData.map((list)=>(
                list.id === currentEleId ?  {...list , task : todo} : list
            ))
            setShowData(updateData)
            setCurrentEleId(null)
            setEdit(true)
        }
        setTodo("")
    }

    let handleEdit = (itemId) =>{
        let editData = showData.find((list)=>(
            list.id === itemId
        ))
        setTodo(editData.task)
        setEdit(false)
        setCurrentEleId(itemId)
    }

    let handleDelete = (itemId) =>{
        let deletedata = showData.filter((list)=>(
            list.id !== itemId
        ))
        setShowData(deletedata)
    }

    let handleCheckBox = (itemId) =>{
        let checkData = showData.map((list)=>(
            list.id === itemId  ? {...list , complete : !list.complete} : list
        ))
        setShowData(checkData)
    }

    let remaining = showData.filter((list)=>(!list.complete)).length

    useEffect(()=>{
        localStorage.setItem("todo" , JSON.stringify(showData))
    },[showData])

  return (

    <div className='mainDiv'>

        <h3 className='headingTag'>Todos</h3>

        <div  className='inputFieldsDiv'>
            <TextField id="outlined-basic" label="Enter Your Task " variant="outlined"  value={todo} onChange={(e)=>setTodo(e.target.value)} />
            <Button variant="contained" onClick={handleTask}>{edit ? "Add Task" : "Update Task"}</Button>
        </div>

        <div className='renderDiv'>
            {
                showData.map((list)=>(
                    <ul key={list.id}>
                        <Checkbox id='checkBox' checked={list.complete} onChange={()=>handleCheckBox(list.id)}  />
                        <li style={{textDecoration : list.complete ? "line-through" : "none"}}>{list.task}</li>
                        <EditOutlinedIcon  onClick={()=>handleEdit(list.id)} />
                        <DeleteOutlinedIcon onClick={()=>handleDelete(list.id)} />
                    </ul>
                    ))
            }
        <h4>{`Remaining Task : ${remaining}`}</h4>
        </div>

    </div>
  )
}

export default To_do 