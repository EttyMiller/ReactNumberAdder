import React from 'react';
import SelectedNumRow from './SelectedNumRow';

class SelectedNumList extends React.Component {

    getSelectedList = () => {
        const { selectedNums , getSelectedNumber, onLockClick, lockedNums} = this.props;

        if (!selectedNums.length) {
            return;
        }

        return (
            <div className="row p-5 rounded" style={{ backgroundColor: 'rgb(233, 236, 239)' }}>
                <div className="col-md-6 col-md-offset-3">
                    <h3>Selected Numbers </h3>
                    {selectedNums.map((sn) =>
                        <SelectedNumRow
                            numId={sn}
                            getSelectedNumber={getSelectedNumber}
                            onLockClick={onLockClick}
                            lockedNums={lockedNums}
                        />)}
                </div>
            </div>
        )
    }

    render() {
        return this.getSelectedList();
    }
}

export default SelectedNumList;