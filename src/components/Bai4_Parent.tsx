import  { Component } from 'react'
import Bai4_Children from './Bai4_Children'

interface State{
    name: string
}
export default class Bai4_Parent extends Component<object,State> {
    constructor(props: object){
        super(props)
        this.state={
            name:'Nguyen Van Nam',
        }
    }
  render() {
    return (
      <>
        <h2>Ho va ten ben component cha: {this.state.name}</h2>
        <Bai4_Children name={this.state.name}/>
      </>
    )
  }
}
