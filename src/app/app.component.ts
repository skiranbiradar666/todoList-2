import { Component, ElementRef, ViewChild } from '@angular/core';

import { Itodo } from './shared/model/post';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'todoList-2';

   todoArr : Array<Itodo>= [
    {
      todoItem : "JS",
      todoId : "121"
    },
    {
      todoItem : "TS",
      todoId : "122"

    },
    {
      todoItem : "Angular",
      todoId : "123"

    }
  ]
  
   editId !: string 
   isInEditMode : boolean = false
  @ViewChild('todoItem') todoItem !: ElementRef

  constructor(private _snackBar: MatSnackBar) {}


  // constructor(){
  //   private _snackBar : MatSnackBar
  // }

  onTodoAdd(){

    if(this.todoItem.nativeElement.value.length > 0){

      let todoObj ={
      todoItem : this.todoItem.nativeElement.value,
      todoId : Date.now().toString()
    }
    this.todoItem.nativeElement.value = ''
    this.todoArr.push(todoObj)

    }  

    this._snackBar.open(`The todo item is created successfully!!!`,'Close',{
        horizontalPosition : "left",
        verticalPosition : "top",
        duration : 3000
      })
  }

  trackById(index : number, todo : Itodo){
    return todo.todoId
  }

  onRemove(id : string){
    let getindex = this.todoArr.findIndex(t => t.todoId === id)
    this.todoArr.splice(getindex, 1)

    this._snackBar.open(`The todo with id ${id} is removed successfully!!!`,'Close',{
      horizontalPosition :"left",
      verticalPosition : "top",
      duration :3000
    })
  }

  onEdit(todo : Itodo){

    this.editId = todo.todoId
    this.todoItem.nativeElement.value = todo.todoItem
    this.isInEditMode = true
  }

  onTodoUpdate(){
    let Update_Todo : Itodo = {
      todoItem : this.todoItem.nativeElement.value,
      todoId : this.editId
    }

    this.todoItem.nativeElement.value = '';

    let getIndex = this.todoArr.findIndex(t => t.todoId === Update_Todo.todoId);
    this.todoArr[getIndex] = Update_Todo;
    this.isInEditMode = false;

    this._snackBar.open(
      `The tod Item updated successfully !!!`,'Close',{
        horizontalPosition : "left",
        verticalPosition : "top",
        duration : 3000
      }
    )
  }
}
