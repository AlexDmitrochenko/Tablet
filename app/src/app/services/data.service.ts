import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { mockDataInterface } from '../interfaces/mockData.interface';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private httpClient: HttpClient) {}

  getData() {
    return this.httpClient.get<mockDataInterface[]>('assets/MOCK_DATA.json')
      .pipe(
        map(items => items.map(item => ({
          ...item,
          date: this.convertToDate(item.date as unknown as string),
          customer: this.convertToCustomer(item.first_name, item.last_name)
        })))
      )
  }


  private convertToDate(dateString: string): Date {
    if (!dateString) return null as any;
    const [day, month, year] = dateString.split('.');
    return new Date(+year, +month - 1, +day); // month в JS от 0 до 11
  }

  private convertToCustomer(firstName:string, lastName:string) {
    if(!firstName || !lastName) return null as any
    const customer = `${firstName} ` + `${lastName}`;
    return customer;
  }
}
