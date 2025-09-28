import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Model } from '../models/model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent {
  name = '';
  email='';

  constructor(private userService: UserService, private router:Router){}

  create(){
    const newUser: Model = { name:this.name,email:this.email};
    this.userService.createUsers(newUser).subscribe({
      next:(model)=>{
        console.log(model);
        alert("User Create Sucssfully!");
        this.router.navigate(['/read']);
      },
       error: (err) => console.error(err)
    })
  }
}
