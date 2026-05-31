import { Injectable } from '@angular/core';
import { Ires, Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private editobj$ : Subject<Itodo> = new Subject<Itodo>()

  editobservable = this.editobj$ as Observable<Itodo>

  todoArray:Array<Itodo>=[
  {
    todoItem:'Ajay',
    todoId:'12'
  },
  {
    todoItem:'Omkar',
    todoId:'22'
  },
  {
    todoItem:'Vishal',
    todoId:'11'
  },
  {
    todoItem:'Madhav',
    todoId:'66'
  }
]
  constructor() { }

oneditobj(etodo:Itodo){
  this.editobj$.next(etodo)
}




featchtodo():Observable<Itodo[]>{
  return of(this.todoArray)

}


ontodoadd(todo:Itodo):Observable<Ires<Itodo>>{
  this.todoArray.push(todo)
  return of ({
    msg:`Todo Added Successfully!!!`,
    data:todo
  })
}

onremovetodo(todoid:string):Observable<Ires<Itodo>>{
  let getindex = this.todoArray.findIndex(t=>t.todoId===todoid)
  let reid = this.todoArray.splice(getindex,1)
  return of ({
    msg:`Todo Removed Successfully!!`,
    data:reid[0]
  })
}

onupdatetodo(todou:Itodo):Observable<Ires<Itodo>>{
  let getindex  = this.todoArray.findIndex(t=>t.todoId===todou.todoId)
  this.todoArray[getindex]=todou
  return of ({
    msg:`Todo Updated Successfully!!!`,
    data:todou
  })
}

}
