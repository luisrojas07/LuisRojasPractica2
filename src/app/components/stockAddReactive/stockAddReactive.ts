import { JsonPipe} from '@angular/common';
import { ChangeDetectionStrategy, Component, signal, output, inject } from '@angular/core';
import { Stock } from '../../interfaces/stock.interface';
import { FormBuilder, ReactiveFormsModule,Validators } from '@angular/forms';

@Component({
  selector: 'app-stock-add-reactive',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './stockAddReactive.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAddReactive {
    stockAddTitle = signal<string>("Formulario Agregar stock - Reactive");

  public name = signal("Gafete");
  public cuantity = signal(1);
  public existence = signal(1);

  OnNewStock = output<Stock>();

  addStock(){
    const newStock: Stock = {
      id: Math.floor(Math.random() * 100),
      name: this.name(),
      cuantity: this.cuantity(),
      existence: this.existence()
    }

    this.OnNewStock.emit(newStock);
    this.resetInputs();
  }

  resetInputs(){
    this.name.set('');
    this.cuantity.set(0);
    this.existence.set(0);
  }

  //public name = signal("felix zelaya");

  private fb = inject(FormBuilder);

  public myForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(5)]],
    cuantity: [0, [Validators.required, Validators.min(3)]],
    existance: [0, [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    console.log(this.name());
  }
 }
