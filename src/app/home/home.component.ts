import { Component, OnInit } from '@angular/core';
import { GetservicesService } from '../service/getservices.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  users: any[]=[];
  tasks: any[]=[];

  newTask : string = '';

  constructor(private getservice : GetservicesService, private http: HttpClient) { }

  ngOnInit(): void {


    this.loadTasks();


    this.loadUsers();


  }


    loadTasks() {

    this.getservice.getTasks().subscribe(data => this.tasks = data);

  }

  loadUsers() {

    this.getservice.getUsers().subscribe(data => this.users = data);

  }

  
 addTask() {

  if (this.newTask.trim()) {
    this.getservice.addTask(this.newTask).subscribe((res: any) => {
      console.log("Response from server:", res);
      if (res.status === 'success') {
        this.loadTasks();   
        this.newTask = '';
      } else {
        alert(res.message || "Error inserting task");
      }
    });
  }
  
}

  
            
  assignTaskFromEvent(task: any, event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const userId = selectElement.value;
    if (!userId) return;
    this.assignTask(task, userId);
  }


  // assignTask(task: any, userId: string) {
  //   this.getservice.updateTask(task.id, 'pending', Number(userId)).subscribe(() => {
  //     this.loadTasks();
  //   });
  // }


  assignTask(task: any, userId: string) {
  this.getservice.updateTask(task.id, 'pending', Number(userId)).subscribe({
    next: (res) => {
      if (res.status === 'success') {
        this.loadTasks();
      } else {
        alert(res.error || 'User already has a pending task. Complete it before assigning a new one.');
   
        this.loadTasks(); 
      }
    },
    error: (err) => {
      alert(err?.error?.error || 'Server error while assigning task');
      this.loadTasks(); 
    }
  });
}


    completeTask(task: any) {
    this.getservice.updateTask(task.id, 'completed').subscribe(() => {
      this.loadTasks();
    });
  }


 changeStatus(task: any, newStatus: string) {
    this.getservice.updateTask(task.id, newStatus, task.assigned_person).subscribe((res: any) => {
      if (res.status === 'success') {
        this.loadTasks();
      } else {
        alert(res.message || "Error updating status");
      }
    });
  }

//   getUserById(userId: number | null) {
//   if (!userId) return null;
//   return this.users.find(u => u.id === userId) || null;
// }





}
