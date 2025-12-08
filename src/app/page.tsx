"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Advocate } from "../app/interfaces/Advocate";

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [sortField, setSortField] = useState<keyof Advocate | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  async function getAdvocates(){
    let response = await axios("/api/advocates");
    setAdvocates(response.data.data);
    setFilteredAdvocates(response.data.data);
  }

  useEffect( () : void => {
    console.log("fetching advocates...");
    getAdvocates();
  }, []);

  const onChange = (e: any) => {
    const searchTerm = e.target.value;

    console.log("filtering advocates...");
    const filteredAdvocates = advocates.filter((advocate) => {
      return (
        advocate.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advocate.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advocate.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advocate.degree.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advocate.specialties.some((specialty) => specialty.toLowerCase().includes(searchTerm.toLowerCase())) ||
        advocate.yearsOfExperience.toString().includes(searchTerm)
      );
    });

    setFilteredAdvocates(filteredAdvocates);
  };

  const onClick = () => {
    console.log(advocates);
    setFilteredAdvocates(advocates);
  };

  const onClickSort = (field: keyof Advocate) => {
    console.log("sorting advocates...");
    const ascending = sortField === field ? !sortAsc : true;
    setSortField(field);
    setSortAsc(ascending);
    
    const sorted = [...filteredAdvocates].sort((a, b) => {
      const aVal = a[field] ?? "";
      const bVal = b[field] ?? "";
      if (aVal < bVal) return ascending ? -1 : 1;
      if (aVal > bVal) return ascending ? 1 : -1;
      return 0;
    });
    setFilteredAdvocates(sorted);
  };

  function getAdvocateList() {
    return filteredAdvocates.map((advocate: Advocate) => {
      return (
          <tr key={advocate.id}>
            <td>{advocate.firstName}</td>
            <td>{advocate.lastName}</td>
            <td>{advocate.city}</td>
            <td>{advocate.degree}</td>
            <td>
              {advocate.specialties.map((s: string) => (
                  <div>{s}</div>
              ))}
            </td>
            <td>{advocate.yearsOfExperience}</td>
            <td>{advocate.phoneNumber}</td>
          </tr>
      );
    });
  }

  function getFieldTitles() {
    return <tr>
      <th onClick={() => onClickSort("firstName")}>First Name</th>
      <th onClick={() => onClickSort("lastName")}>Last Name</th>
      <th onClick={() => onClickSort("city")}>City</th>
      <th onClick={() => onClickSort("degree")}>Degree</th>
      <th onClick={() => onClickSort("specialties")}>Specialties</th>
      <th onClick={() => onClickSort("yearsOfExperience")}>Years of Experience</th>
      <th onClick={() => onClickSort("phoneNumber")}>Phone Number</th>
    </tr>;
  }

  function getAdvocateTable() {
    if (filteredAdvocates.length === 0) {
      return <p>No advocates found</p>;
    } else {  
      return <table>
        <thead>
        {getFieldTitles()}
        </thead>
        <tbody>
        {getAdvocateList()}
        </tbody>
      </table>;
    }
  }

  return (
    <main style={{margin: "24px"}}>
      <h1>Solace Advocates</h1>
      <br/>
      <br/>
      <div>
        <p>Search</p>
        <p>
          Searching for: <span id="search-term"></span>
        </p>
        <input style={{border: "1px solid black"}} onChange={onChange}/>
        <button className={'p-5'} onClick={onClick}>Reset Search</button>

      </div>
      <br/>
      <br/>
      {getAdvocateTable()}
    </main>
  );
}
