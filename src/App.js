
import React from "react";
import { hot } from 'react-hot-loader/root';

class App extends React.Component {
  buttonClick(){
      console.log('click done')
    }
    
    

    
  render() {
    const { name } = this.props;
    let 
  
    return (
      <>
        <h1>
          Hello {name}
        </h1>
        <button onClich={this.buttonClick} id="btn">
          click
        </button>
      </>
    );
  }
}

export default hot(App);
