import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  standalone: false,
  selector: 'app-appointments',
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css']
})
export class AppointmentsComponent implements OnInit {

  appointments: any[] = [];

  newApp: any = this.resetForm();

  editMode = false;
  editId: number | null = null;

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.getAppointments()
      .subscribe((res: any) => this.appointments = res);
  }

  resetForm() {
    return {
      patientName: '',
      phone: '',
      doctor: '',
      start: '',
      end: '',
      notes: ''
    };
  }

  save() {
    if (this.editMode && this.editId != null) {
      this.api.updateAppointment(this.editId, this.newApp)
        .subscribe(() => {
          this.load();
          this.cancel();
        });
    } else {
      this.api.addAppointment(this.newApp)
        .subscribe(() => {
          this.load();
          this.newApp = this.resetForm();
        });
    }
  }

  edit(app: any) {
    this.newApp = { ...app };
    this.editMode = true;
    this.editId = app.id;
  }

  delete(id: number) {
    this.api.deleteAppointment(id)
      .subscribe(() => this.load());
  }

  cancel() {
    this.editMode = false;
    this.editId = null;
    this.newApp = this.resetForm();
  }

}
