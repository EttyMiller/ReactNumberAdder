import React, { useState } from 'react';

import NumRow from './NumRow';
import SelectedNumList from './SelectedNumList';

class NumberTable extends React.Component {

    state = {
        numbers: [],
        selectedNums: [],
        lockedNums: []
    };

    onAddClick = () => {
        let x = Math.floor(Math.random() * 1000) + 1;

        const newRandomNumber = {
            id: x,
            number: x
        }

        this.setState({ numbers: [...this.state.numbers, newRandomNumber] });
    }

    onAddToSelectedClick = (n) => {
        if (this.state.selectedNums.includes(n.id)) {
            this.setState({ selectedNums: [...this.state.selectedNums.filter(id => n.id != id)] })
        }
        else {
            this.setState({ selectedNums: [...this.state.selectedNums, n.id] })
        }
    }

    onLockClick = (numId) => {
        if (this.state.lockedNums.includes(numId)) {
            this.setState({ lockedNums: [...this.state.lockedNums.filter(id => numId != id)] })
        }
        else {
            this.setState({ lockedNums: [...this.state.lockedNums, numId] })
        }
    }

    getSelectedNumber = (id) => {
        return ([...this.state.numbers.filter(n => n.id == id)][0].number);
    }


    getTable = () => {
        return (
            <table className='table table-hover table-striped table-bordered'>
                <thead>
                    <tr>
                        <th style={{ width: '25%' }}>Number</th>
                        <th>Add/Remove</th>
                    </tr>
                </thead>
                <tbody>
                    {this.state.numbers.map((n) =>
                        <NumRow key={n.id}
                            num={n}
                            onAddToSelectedClick={() => { this.onAddToSelectedClick(n) }}
                            selectedNums={this.state.selectedNums}
                            lockedNums={this.state.lockedNums}
                        />)}
                </tbody>
            </table>
        )
    }

    render() {
        return (
            <>
                <div className='container mt-5'>
                    <div className="col-md-12">
                        <button className="btn btn-success btn-lg w-100" onClick={this.onAddClick}>Add</button>
                    </div>
                    {this.getTable()}
                    <SelectedNumList
                        selectedNums={this.state.selectedNums}
                        getSelectedNumber={this.getSelectedNumber}
                        onLockClick={this.onLockClick}
                        lockedNums={this.state.lockedNums}
                    />
                </div>

            </>
        )
    };
}

export default NumberTable;
