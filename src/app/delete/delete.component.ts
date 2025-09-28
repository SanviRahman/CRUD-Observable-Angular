import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Model } from '../models/model';


@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.css']
})
export class DeleteComponent {
  id: number | null = null;

  constructor(private userService: UserService) { }

  delete() {
    if (!this.id) return;

    this.userService.deleteUser(this.id).subscribe({
      next: () => {
        console.log('User deleted');
        alert('User deleted successfully!');
      },
      error: (err) => console.error(err)
    });
  }

}
