import { Component, Input } from '@angular/core';
import { ModalService } from '../../service/modal/modal';

@Component({
  selector: 'modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {

  @Input() modalId!: string 

  constructor(
    readonly modalService: ModalService
  ) { }

  isToggled() {
    return (this.modalId === this.modalService.modalId() && this.modalService.show())
  }
}
