import { Component, OnInit } from '@angular/core';
import { Model } from '../models/model';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-read',
  templateUrl: './read.component.html',
  styleUrls: ['./read.component.css']
})
export class ReadComponent implements OnInit {
  models: Model[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        // নিশ্চিত করো data আসলে Model[] টাইপের
        this.models = data as Model[];
      },
      error: () => alert('There is an error fetching users')
    });
  }
}
