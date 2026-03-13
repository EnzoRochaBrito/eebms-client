import { Component, OnDestroy } from '@angular/core';
import { Topbar } from '../../layout/topbar/topbar';
import { DefaultInput } from '../../../../libs/shared/component/default-input/default-input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormErrMessage, FormErrObj } from '../../../../libs/shared/component/default-input/input.error.types';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ModalService } from '../../../../libs/shared/service/modal/modal';
import { Modal } from '../../../../libs/shared/component/modal/modal';
import { EnterpriseCreatedModal } from './enterprise-created-modal/enterprise-created-modal';

@Component({
  selector: 'app-create-enterprise',
  imports: [Topbar, DefaultInput, ReactiveFormsModule, CommonModule, EnterpriseCreatedModal],
  templateUrl: './create-enterprise.html',
  styleUrl: './create-enterprise.css',
})
export class CreateEnterprise implements OnDestroy {

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
    private readonly modalService: ModalService
  ) { }

  /**
   * Create enterprise form group error object
   */
  cefgError: FormErrObj = {
    enterpriseOwnerName: {
      required: "Nome obrigatório",
      minlength: "Mínimo de 6 caractéres",
      maxlength: "Máximo de 125 caractéres",
    },
    enterpriseOwnerEmail: {
      required: "Email obrigatório",
      email: "Email inválido",
    },
    enterpriseName: {
      required: "Nome obrigatório",
      minlength: "Mínimo de 6 caractéres",
      maxlength: "Máximo de 125 caractéres",
    },
    enterpriseDomain: {
      required: "Domínio obrigatório",
      minlength: "Mínimo de 6 caractéres",
      maxlength: "Máximo de 125 caractéres",
    }
  }

  createEnterpriseFormGroup = new FormGroup({
    enterpriseOwnerName: new FormControl<string>("", [Validators.required, Validators.minLength(6), Validators.maxLength(125)]),
    enterpriseOwnerEmail: new FormControl<string>("", [Validators.required, Validators.email]),
    enterpriseName: new FormControl<string>("", [Validators.required, Validators.minLength(6), Validators.maxLength(125)]),
    enterpriseDomain: new FormControl<string>("", [Validators.required, Validators.minLength(6), Validators.maxLength(125)]),
  })

  
  async createEnterprise() {
    const formControls = this.createEnterpriseFormGroup.controls;
    const createEnterpriseModel: CreateEnterpriseModel = {
      enterprise_name: formControls.enterpriseName.value!,
      enterprise_domain: formControls.enterpriseDomain.value!,
      enterprise_owner: {
        name: formControls.enterpriseOwnerName.value!,
        email: formControls.enterpriseOwnerEmail.value!
      }
    }
    this.modalService.toggle("enterprise-created")
    
    // this.http.post("/enterprise", createEnterpriseModel, { withCredentials: true, observe: "response" }).subscribe({
    //   next: (r) => {
    //     if (r.ok) { // enterprise was created successfully
    //       this.router.navigate([""]);
    //     }
    //   }
    // }).unsubscribe()
  }

  ngOnDestroy(): void {
    this.modalService.close();
  }

}

type CreateEnterpriseModel = {
    enterprise_name: string
    enterprise_domain: string
    enterprise_owner: {
      name: string,
      email: string
    }
}