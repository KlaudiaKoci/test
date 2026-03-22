import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import AOS from 'aos';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']

})
export class HomeComponent implements OnInit {


  title = 'Home';

  constructor(private api: ApiService, private router: Router) { }

  waiting: any[] = [];


  ngOnInit(): void {
    AOS.init();
    this.api.getToday().subscribe((res: any) => this.waiting = res);

  }

}
