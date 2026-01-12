import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  userName: string | null = 'Theja';
  loggedIn: boolean = false;
  private _user = inject(UserService);


  ngOnInit(): void {
    this.loggedIn = this._user.userLoggedIn();
  
    if (this.loggedIn) {
      this.userName = this._user.currentUserName();
   
    }
  }

  clear():void{
    this._user.clearLocalStorage();
  }
}
