import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 
  newTask=signal<string>('')
  taskList=signal<string[]>([])
  editIndex=signal<number|null>(null)

  addNewTask(){


    if(!this.newTask().length) return
   

    if(this.editIndex()===null){
      
      this.taskList.update(val=>[...val,this.newTask()])
    }
    else{
      this.taskList.update(val=>{
        this.taskList()[this.editIndex()!]=this.newTask()
        return this.taskList()
      })

    }


    this.newTask.set('')
    this.editIndex.set(null)
  }

  deleteTask(index:number){
    this.taskList.update(oldTasks=>oldTasks.filter((_,i)=>i!==index))
  }

  editTask(item:string,index:number){
    this.editIndex.set(index)
    this.newTask.set(item)
  }

  cancelEdit(){
    this.editIndex.set(null)
    this.newTask.set('')
  }

}
