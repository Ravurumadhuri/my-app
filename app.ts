import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common'

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-app');
  username = "";
  getUserName(event: Event) {
    //this.username=(event.target as HTMLInputElement).value



  }
  display = true
  val = 10
  displayOneDiv = true
  toggleDivs() {
    this.displayOneDiv = !this.displayOneDiv
  }
  hide() {
    this.display = false
  }
  show() {
    this.display = true
  }
  toggle() {
    this.display = !this.display
  }
  setUserName() {
    this.username = "Madhuri"
  }
  getUserNameWithTemplate(val: string) {
    this.username = val

  }

  count: number = 0
  handleIncrement() {
    this.count = this.count + 1
  }
  handleDecrement() {
    this.count = this.count - 1
  }
  hadleReset() {
    this.count = 0
  }
  handleCounter(val: string) {
    if (val == 'minus') {
      this.count = this.count - 1
    } else if (val == "plus") {
      this.count = this.count + 1
    } else {
      this.count = 0
    }
  }
  color = 'gold'
  handleColor(val: string) {
    this.color = val
  }
  changeColor(event: Event) {
    this.color = (event.target as HTMLInputElement).value
  }
  users = ['madhuri', 'sagarika', 'dhana', 'manasa', 'bhavya']
  students = [
    { name: 'madhuri', age: 29, email: 'madhu@gmail.com' },
    { name: 'sagarika', age: 20, email: 'sag@gmail.com' },
    { name: 'dhana', age: 25, email: 'dhana@gmail.com' },
    { name: 'manasa', age: 24, email: 'manasa@gmail.com' },
    { name: 'bhavya', age: 23, email: 'bhavs@gmail.com' }
  ]
  getname(name: string) {
    console.log(name)
  }
  handleEvent(event: Event) {
    console.log("function called", event.type);
    console.log("function called", (event.target as HTMLInputElement).value)

  }
  // data=100;
  counts = signal(10);
  // constructor() {
  //   effect(() => {
  //     console.log(this.counts());
  //   })
  // }
  updateValue(val: string) {
    if (val == 'dec') {
      this.counts.set(this.counts() - 1)
    } else {
      this.counts.set(this.counts() + 1)
    }
    // this.data=200;


    // this.counts.set(200)
  }
  data: WritableSignal<number> = signal(10);
  // count1:Signal<number>=computed(()=>20)
  updateSignal() {
    // this.data.set("hello");
    this.data.update(val => val + 1)
  }
  x = signal(10)
  y = signal(20)
  z = computed(() => this.x() + this.y())
  updateCompute() {
    console.log(this.z());
    this.z
    this.x.set(100);
    console.log(this.z())
  }
  updateXValue() {
    this.x.set(1000)
  }
  userName = signal('Madhuri')
  // constructor(){
  //   effect(()=>{
  //     console.log(this.userName())
  //   })
  // }
  count2 = signal(0);
  displayHeading = false;
  // constructor(){
  //   effect(()=>{
  //     console.log(this.userName())
  //   })
  // }
  constructor() {
    effect(() => {
      if (this.count2() == 2) {
        this.displayHeading = true
        setTimeout(() => {
          this.displayHeading = false
        }, 4000)
      } else {
        this.displayHeading = false

      }
    })
  }
  users1 = ['madhuri', 'dhana', 'sagarika', 'manasa', 'vinay', 'john', 'sirisha', 'bhavya', 'himaja']
  // users1=[]
  name = "Madhuri";
  task = "Meeting at 10Am";
  taskList: { id: number, name: string }[] = []
  addTask() {
    this.taskList.push({ id: this.taskList.length + 1, name: this.task })
    console.log(this.taskList)
    this.task = ""

  }
  deleteTask(id: number) {
    this.taskList = this.taskList.filter((item) => item.id != id)

  }
  color1 = "green"
  fontSize = "30px"
  fontSizeNormal = "50px"
  fontSizeBig = "100px"
  zoom = true
  zoomToggle() {
    this.zoom = !this.zoom
  }
  show1 = true
  students1 = ['madhuri', 'dhana', 'manasa', 'bhavya', 'Sagarika'];
  studentData = [
    { name: 'madhuri', age: 29, email: 'madhu@gmail.com' },
    { name: 'sagarika', age: 20, email: 'sag@gmail.com' },
    { name: 'dhana', age: 25, email: 'dhana@gmail.com' },
    { name: 'manasa', age: 24, email: 'manasa@gmail.com' },
    { name: 'bhavya', age: 23, email: 'bhavs@gmail.com' }
  ]

}
