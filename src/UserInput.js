import React, { Component } from "react";
//Navigate to the UserInput component. Inside the handleSubmit event handler, but before you set the
//input to an empty string, call your addName function with the name that you want to add to the array of names.
class UserInput extends Component {
  state = { name: "" };
  updateName = (event) => this.setState({ name: event.target.value });
  handleSubmit = (event) => {
    event.preventDefault();
    this.props.addName(this.state.name);

    this.setState({ name: "" });
  };
  render() {
    return (
      <form onSubmit={this.handleSubmit} className="name-input-form">
        <div className="name-submit">
          <label htmlFor="name" className="input-label">
            Add a new name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Ann"
            value={this.state.name}
            onChange={this.updateName}
          />
        </div>
        <input type="submit" value="Create Name Tag" />
      </form>
    );
  }
}

export default UserInput;
//The App component holds the state of names and the addName and removeName functions.
//It passes the addName function to the UserInput component so that, when the user submits a name, state
//within the UserInput component is updated, then the addName function is called so the names in the App
//component’s state can be updated.The App component passes the names and removeName function to the
//NameTagList component. The NameTagList component both creates the list of name tags and passes the names
//and function to the NameTag component so that it has the data it needs for each individual name tag.
//Something important to keep in mind is that the names and the addName and removeName functions are all
//passed as props down to the UserInput, NameTagList, and NameTag components – giving those components the
//data they need to create a UI with an input field, a list of notes, and individual notes that can be removed.
