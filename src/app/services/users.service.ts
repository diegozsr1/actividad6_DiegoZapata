import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { IResponse, IUser } from '../interfaces/iuser.interface';


@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private httpClient = inject(HttpClient);
  private baseUrl: string = "https://peticiones.online/api/users";

  getAllUsers(page: number): Promise<IResponse> {
    const url = `${this.baseUrl}?page=${page}`;
    return lastValueFrom(this.httpClient.get<IResponse>(url));
  }

  getById(_id: string): Promise<IUser> {
  return lastValueFrom(this.httpClient.get<IUser>(`${this.baseUrl}/${_id}`)
  );
  }

  insert (user: IUser): Promise<IUser> {
    return lastValueFrom(this.httpClient.post<IUser>(this.baseUrl, user ))
  }

  deleteById(_id: string | undefined): Promise<IUser> {
    return lastValueFrom(this.httpClient.delete<IUser>(`${this.baseUrl}/${_id}`))
  }
  
  updateById(_id: string | undefined, user: IUser): Promise<IUser> {
    return lastValueFrom(this.httpClient.put<IUser>(`${this.baseUrl}/${_id}`, user))
  }
}
