import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';
import { TodoService } from '../../service/todo.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  editid!:Itodo
isineditmode:boolean=false
@ViewChild('todoform') todoform!:NgForm

  constructor(private _todoservice:TodoService ,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
    this._todoservice.editobservable
    .subscribe({
      next:data=>{
        this.todoform.form.patchValue(data)
        this.isineditmode=true
        this.editid=data

      }
    })
  }


  onsubmit(){
    if(this.todoform.valid){
      let todoobj:Itodo={
        ...this.todoform.value,
        todoId:Date.now().toString()
      }
this._todoservice.ontodoadd(todoobj)
.subscribe({
  next:data=>{
    this._snackbar.opensnackbar(data.msg)
    this.todoform.reset()
  },
  error:err=>{
    console.log(err);
    
  }
})

    }
  }



  onupdate(){
    if(this.todoform.valid){
      let updateobj:Itodo={
        ...this.todoform.value,
        todoId:this.editid.todoId
      }
      this._todoservice.onupdatetodo(updateobj)
      .subscribe({
        next:data=>{
          this._snackbar.opensnackbar(data.msg)
          this.isineditmode=false,
          this.todoform.reset()
        },
        error:err=>{
          this._snackbar.opensnackbar(err)
        }
      })
    }
  }
}
