import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  // constructor() { }

  /**
   * Checks if a user is logged in.
   * @returns true if a user is logged in, false otherwise.
   */
  userLoggedIn(): boolean {
    
    return !!localStorage.getItem('userData');
  }


  /**
   * Gets the current user's name.
   * @returns The current user's name, or null if not logged in.
   */
  currentUserName(): string | null {
    const userData = localStorage.getItem('userData');
    console.log(userData);
    return userData ? JSON.parse(userData).name : null;
  }

  clearLocalStorage(): void {
  //Assigning manually to local storage 
  localStorage.setItem('demoKey', JSON.stringify({ message: 'Hello Theja!', time: new Date().toISOString() }));

  //Logging content before clearing
  const storedValue = localStorage.getItem('demoKey');
  console.log('Stored value before clearing:', storedValue);

  // Clearing everything from local storage
  localStorage.clear();

  // logging localstorage after clearing the data
  console.log('LocalStorage after clearing:', localStorage);
}
}
