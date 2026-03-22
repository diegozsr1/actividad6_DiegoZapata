import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { UserFormComponent } from "../../components/user-form/user-form.component";

@Component({
  selector: 'app-update-user',
  imports: [UserFormComponent],
  templateUrl: './update-user.component.html',
  styleUrl: './update-user.component.css',
})
export class UpdateUserComponent {
  _id = input.required<string>()
  router = inject(Router)
  userService = inject(UsersService)
  

  async ngOnInit(){
    const response = await this.userService.getById(this._id())
    if(this._id() != response._id){
      this.router.navigate(['/home'])
    }
    
  }
}
