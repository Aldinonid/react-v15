import React from 'react'
import { Button } from '../components/Button';

interface HomeProps {
  name: string;
}

interface HomeState {
  count: number;
}

export default class Home extends React.Component<HomeProps, HomeState> {
  constructor(props: HomeProps) {
    super(props)

    this.state = {
        count: 0
    }

    this.increment = this.increment.bind(this)
  }

  increment() {
    this.setState(prev => ({ count: prev.count + 1 }))
  }

  render() {
    return (
      <div>
        <h1>Hello {this.props.name} from React 15 + TS!</h1>
        <p>Count: {this.state.count}</p>
        <Button onClick={this.increment} >
            Increment
        </Button>
      </div>
    )
  }
}
