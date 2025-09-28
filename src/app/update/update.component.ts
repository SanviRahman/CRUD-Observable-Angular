import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Model } from '../models/model';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent {
  id:number | null = null;
  name= '';
  email= '';

  constructor(private userService: UserService){}

  update(){
    if(!this.id){
      return;
    }

    const updateUser: Model = { name: this.name,email:this.email};
    this.userService.updateUsers(this.id,updateUser).subscribe({
      next:(index)=>{
        console.log(index);
        alert('User Update Successfully');
      },
      error:(err)=>{
        console.error(err);
      }
    })
  }
}
