import { Component } from '@angular/core';

@Component({
  selector: 'app-databinding',
  imports: [],
  templateUrl: './databinding.component.html',
  styleUrl: './databinding.component.css'
})
export class DatabindingComponent {

  course="Full stack developement"
  fontColor="red"
  

  //changeFontColor('blue')
  changeFontColor(color:string)
  {
     this.fontColor=color;
  }

  onBtnClick()
  {
    alert("Good morning")
  }

   onBtndblClick()
  {
    alert("Good morning")
  }

}
