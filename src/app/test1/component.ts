import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, resource } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-name',
  template: '{{data.value()}}',
})
export class Test1Component implements OnInit {
  #http = inject(HttpClient);

  data = resource({
    loader: async (input) => {
      return firstValueFrom(this.#http.get(`test.text`, { responseType: 'text' }));
    },
  });
  constructor() {}

  ngOnInit(): void {}
}
