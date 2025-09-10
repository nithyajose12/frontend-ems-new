// data is the array of employee objects sent from App.jsx
// onEdit is a callback function that will be called when edit option is clicked
// onDelete is a callback function that will be called when delete option is clicked
export default function EmployeeTable({data,onEdit,onDelete}) {
    return(
        // here we will write the html
        <div className="card shadow-sm">
            <div className="card-body">
                <h5 className="card-title mb-3">Employees List</h5>
                <table className="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th>Emp Id</th>
                            <th>Emp Name</th>
                            <th>Designation</th>
                            <th>Department</th>
                            <th>Date of Joining</th>
                            <th>Contact Details</th>
                            <th>Is Active</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* if data is valid and has atleast one record then proceed */}
                        {/* here we will be dynamically generating the rows for each employee */}
                        {/* we are assuming we will get the data from App.jsx from the backend */}
                        {data && data.length>0 ? (
                            // map the data for each row, emp is the each employee, idx is the index
                            data.map((emp,idx)=>(
                                //give a key to the row, if emp id available use it or give the index
                                <tr key={emp.EmployeeId ?? idx}>
                                    <td>{emp.EmployeeId ?? idx+1}</td>
                                    <td>{emp.EmployeeName}</td>
                                    <td>{emp.Designation}</td>
                                    <td>{emp.Department.DepartmentName}</td>
                                    <td>{emp.DateOfJoining ?? idx}</td>
                                    <td>{emp.Contact}</td>
                                    <td>{emp.IsActive? "Yes": "No"}</td>
                                    <td>
                                        <div className="d-flex justify-content-end gap-2">
                                            {/* primary is blue and danger is red */}
                                            <button className="btn btn-sm btn-outline-primary" onClick={()=>onEdit(emp)}>Edit</button>
                                            {/* for arrow function, for a single sentence, no need for curly brackets, but if its not (like below) then put the {} */}
                                            <button className="btn btn-sm btn-outline-danger"onClick={()=>{if (confirm("Do you really want to delete?"))onDelete(emp.EmployeeId);}}>Delete</button>
                                            {/* for delete we just need the EmployeeId */}
                                            {/* since deletion is a destructive process, we will add a confirmation as well */}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ):(
                            <tr>
                                {/* we have nothing else to print, so just span the whole 8 cols
                                empid, empname.... actions,  */}
                                <td colSpan="8" className="text-center py-4">No Records!</td>
                            </tr>
                        )}
                        {/*so we have to give if and an else part or else it will show error, we 
                        wrote the if and else part in that yellow () */}
                    </tbody>
                </table>
            </div>
        {/* card is a bootstrap style and here we added a shadow too */}
        </div>
    );
}