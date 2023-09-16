import React, { Component } from 'react';
import './dropdown.css';
import Dropdown from 'react-bootstrap/Dropdown';

class MultiLevelDropdown extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedItem: null,
      subItems: {
        Item1: ['Subitem 1.1', 'Subitem 1.2', 'Subitem 1.3'],
        Item2: ['Subitem 2.1', 'Subitem 2.2'],
        Item3: ['Subitem 3.1'],
      },
    };
  }

  handleItemClick = (item) => {
    this.setState((prevState) => ({
      selectedItem: prevState.selectedItem === item ? null : item,
    }));
  };

  render() {
    const { selectedItem, subItems } = this.state;

    return (
      <div className="container">
        <h2>Multi-Level Dropdown</h2>
        <div className="custom-dropdown">
          <Dropdown>
            <Dropdown.Toggle
              variant="default"
              id="dropdown-basic"
              className={selectedItem ? '' : 'collapsed'}
            >
              {selectedItem || 'Select an item'}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {Object.keys(subItems).map((item, index) => (
                <div key={index}>
                  <Dropdown.Item onClick={() => this.handleItemClick(item)}>
                    {item}
                  </Dropdown.Item>
                  {selectedItem === item && (
                    <ul className={`nested-dropdown ${selectedItem === item ? 'active' : ''}`}>
                      {subItems[item].map((subItem, subIndex) => (
                        <li key={subIndex}>{subItem}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
    );
  }
}

export default MultiLevelDropdown;
