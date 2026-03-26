import React from 'react'

const DepartmentForm = () => {
    const {departmentName,setDepartmentName}=React.useState('')
  return (
    <div>
        <h1>Department form</h1>
        <form>
            <label htmlFor='Department'>Department form:</label>
            <select values={departmentName} onChange={(e) => setDepartmentName(e.target.value)}>
                <option value=''>Select Department</option>
                <option htmlFor="hr"value='HR'>HR</option>
                 <option htmlFor="it" value='IT'>IT</option>
               <option htmlFor="finance" value='Finance'>Finance</option>
            </select>
            <p>Selected department:{departmentName}</p>
        </form>
        </div>
  )
}

export default DepartmentForm