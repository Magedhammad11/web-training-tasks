import React, {Component} from 'react';
class Child extends Component{
    render(){
        return(
            <div>
                <table>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                    </tr>
                </table>
            </div>
        )
    }
}
export default Child