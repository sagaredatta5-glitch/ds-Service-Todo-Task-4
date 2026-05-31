import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { TodoService } from '../../service/todo.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

todoarry:Array<Itodo> = []

  constructor(private _todoservice:TodoService, private _snacknar:SnackbarService) { }

  ngOnInit(): void {
  this._todoservice.featchtodo()
  .subscribe({
    next:data=>{
      this.todoarry=data
    },
    error:err=>{
      console.log(err);
      
    }
  })


  }

  onremove(todoid:string){
    this._todoservice.onremovetodo(todoid)
    .subscribe({
      next:data=>{
        this._snacknar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snacknar.opensnackbar(err)
      }
    })
  }

  onedit(edit:Itodo){
this._todoservice.oneditobj(edit)
  }

}
