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
  displayedColumns: string[] = ['id', 'customer', 'date', 'status', 'actions'];
  dataSource = new MatTableDataSource<mockDataInterface>([]);
  isLoading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private dataService: DataService) {}

  ngOnInit() {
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
