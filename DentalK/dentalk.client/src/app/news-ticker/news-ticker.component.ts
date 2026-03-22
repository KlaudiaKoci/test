import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-news-ticker',
  standalone: false,
  templateUrl: './news-ticker.component.html',
  styleUrl: './news-ticker.component.css'
})
export class NewsTickerComponent implements OnInit {
  news: any[] = [];
  constructor(private api: ApiService, private router: Router) { }

  ngOnInit(): void {
    this.fetchNews();
  }

  fetchNews() {
   
    this.api.getNews().subscribe((res: any) => this.news = res);
  }
}
