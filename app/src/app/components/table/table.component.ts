import { Component, ViewChild } from '@angular/core';
import { delay } from 'rxjs';
import { mockDataInterface } from '../../interfaces/mockData.interface';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort, MatSortModule } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import { MatProgressSpinner } from '@angular/material/progress-spinner'
import { DataService } from '../../services/data.service';


@Component({
  selector: 'app-table',
  imports: [
    MatTableModule,
    MatIconModule, 
    MatPaginatorModule, 
    MatProgressSpinner,
    MatSortModule,
    CommonModule, 
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  /*
    displayedColumns: string[] = ['id', 'customer', 'date', 'status', 'actions']
    Если переменную не меняешь то можешь просто ставить const readonly 
    Так же такое можно выносить в какой-то models.ts в котором через Enum каждое значение обозначить и потом объявить массив такой
    По типу 
    export enum EDisplayColumns {
      id = 'id',
      customer = 'customer',
      date = 'date',
      status = 'status',
      actions = 'actions',
    }

    export const displayedColumns = [
    EDisplayColumns.id, 
    EDisplayColumns.customer, 
    EDisplayColumns.date, 
    EDisplayColumns.status, 
    EDisplayColumns.actions
    ]

    И здесь в компоненты просто
    const readonly displayedColumns = displayedColumns;
  */
  displayedColumns: string[] = ['id', 'customer', 'date', 'status', 'actions'];
  dataSource = new MatTableDataSource<mockDataInterface>([]);
  // isLoading как писал в шаблоне попробуй RxJs isLoading = new BehaviorSubject<boolean>(false); почитай как работать с ними
  isLoading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    /*
      Это можно чуть по другому написать
      this.dataService.getData()
      .pipe(
        delay(2000),
        tap((data) => {
          this.dataSource.data = data;
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
          this.isLoading = false;
        }),
        catchError((err) => {
        this.isLoading = false;
        })
      ).subscribe()

      Твоя реализация тоже жизненная
    */
    this.dataService.getData()
    .pipe(delay(2000))
    .subscribe({
      next: data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.isLoading = false;
      },
      error: ()=> {
        this.isLoading = false;
      }
    });
  }
}
