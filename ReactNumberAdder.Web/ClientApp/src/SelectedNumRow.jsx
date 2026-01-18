import React from 'react';

class SelectedNumRow extends React.Component {
    render() {
        const { numId, onLockClick, lockedNums } = this.props;
        return (<>
            <ul className="list-group">
                <li className="list-group-item">
                    {this.props.getSelectedNumber(numId)}
                    <button
                        className={`ms-5 btn btn-primary`}
                        onClick={() => onLockClick(numId)}
                    >{lockedNums.includes(numId) ? 'Unlock' : 'Lock'}</button>
                </li>
            </ul>
        </>)
    }
}

export default SelectedNumRow;
