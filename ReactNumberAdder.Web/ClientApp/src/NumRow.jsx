import React from 'react';

class NumRow extends React.Component {

    render() {
        const { onAddToSelectedClick, selectedNums, num, lockedNums } = this.props;
        return (<tr>
            <td>{num.number}</td>
            <td>
                <button className={`btn btn-${selectedNums.includes(num.id) ? 'danger' : 'primary'}`}
                    onClick={onAddToSelectedClick}
                    disabled={lockedNums.includes(num.id)}>
                    {selectedNums.includes(num.id) ? 'Remove From Selected' : 'Add to Selected'}
                </button>
            </td>
        </tr>)
    }
}

export default NumRow;
