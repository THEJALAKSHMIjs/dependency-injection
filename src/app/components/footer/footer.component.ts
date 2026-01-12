import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent implements OnInit {
  private readonly _userService = inject(UserService);
  public currentUser: string | null = 'Theja';


  ngOnInit(): void {
    if (this._userService.userLoggedIn()) {
      this.currentUser = this._userService.currentUserName();
    }
  }

  clear(): void{
    this._userService.clearLocalStorage();
  }
}
