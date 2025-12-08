"use client";

import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Advocate } from "@/interfaces/Advocate";

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [sortField, setSortField] = useState<keyof Advocate | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  async function getAdvocates(){
    setLoading(true);
    try {
      const response = await axios("/api/advocates");
      if (response.status === 200 && Array.isArray(response.data.data)) {
        setAdvocates(response.data.data);
        setError(null);
      } else {
        setAdvocates([]);
        setError(response.data.error || "Invalid response data from API");
      }
    } catch (err: any) {
      console.error("Error fetching advocates:", err);
      setAdvocates([]);
      setError(err.response?.data?.error || "Failed to fetch advocates");
    } finally {
      setLoading(false);
    }
  }

  useEffect( () : void => {
    console.log("fetching advocates...");
    getAdvocates();
  }, []);

  // Memoized filtered and sorted advocates
  const filteredAdvocates = useMemo(() => {
    let result = advocates;

    // Apply search filter
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      result = result.filter((advocate) => {
        return (
          advocate.firstName.toLowerCase().includes(lowerSearchTerm) ||
          advocate.lastName.toLowerCase().includes(lowerSearchTerm) ||
          advocate.city.toLowerCase().includes(lowerSearchTerm) ||
          advocate.degree.toLowerCase().includes(lowerSearchTerm) ||
          advocate.specialties.some((specialty) => specialty.toLowerCase().includes(lowerSearchTerm)) ||
          advocate.yearsOfExperience.toString().includes(searchTerm)
        );
      });
    }

    // Apply sorting
    if (sortField) {
      result = [...result].sort((a, b) => {
        const aVal = a[sortField] ?? "";
        const bVal = b[sortField] ?? "";
        if (aVal < bVal) return sortAsc ? -1 : 1;
        if (aVal > bVal) return sortAsc ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [advocates, searchTerm, sortField, sortAsc]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const onClick = () => {
    setSearchTerm("");
  };

  const onClickSort = (field: keyof Advocate) => {
    const ascending = sortField === field ? !sortAsc : true;
    setSortField(field);
    setSortAsc(ascending);
  };

  // Format phone numbers
  const formatPhoneNumber = (num: number) => {
    const str = num.toString();
    return `(${str.slice(0,3)}) ${str.slice(3,6)}-${str.slice(6)}`;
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
              {advocate.specialties.map((s: string, index: number) => (
                  <div key={index}>{s}</div>
              ))}
            </td>
            <td>{advocate.yearsOfExperience}</td>
            <td>{formatPhoneNumber(advocate.phoneNumber)}</td>
          </tr>
      );
    });
  }

  function getFieldTitles() {
    return <tr>
      <th className={'p-2'} onClick={() => onClickSort("firstName")}>First Name</th>
      <th className={'p-2'} onClick={() => onClickSort("lastName")}>Last Name</th>
      <th className={'p-2'} onClick={() => onClickSort("city")}>City</th>
      <th className={'p-2'} onClick={() => onClickSort("degree")}>Degree</th>
      <th className={'p-2'} onClick={() => onClickSort("specialties")}>Specialties</th>
      <th className={'p-2'} onClick={() => onClickSort("yearsOfExperience")}>Years of Experience</th>
      <th className={'p-2'} onClick={() => onClickSort("phoneNumber")}>Phone Number</th>
    </tr>;
  }

  function getAdvocateTable() {
    if (loading) {
      return (
        <div className="flex items-center justify-center p-8">
          <div className="flex flex-col items-center gap-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
            <p className="text-gray-600">Loading advocates...</p>
          </div>
        </div>
      );
    }
    if (error) {
      return <p className="text-red-600">{error}</p>;
    }
    if (filteredAdvocates.length === 0) {
      return <p>No advocates found</p>;
    }
    return (
      <table>
        <thead>
        {getFieldTitles()}
        </thead>
        <tbody>
        {getAdvocateList()}
        </tbody>
      </table>
    );
  }

  return (
    <main className={'m-10'}>
      <h1 className={'text-2xl font-bold'}>Solace Advocates</h1>
      <br/>
      <br/>
      <div>
        <input className={'p-2 border-2 border-black rounded-lg'} style={{border: "1px solid black"}} placeholder="Search for an advocate" onChange={onChange} disabled={loading}/>
        <button className={'p-2 border-2 border-black ml-6 rounded-lg'} onClick={onClick} disabled={loading}>Reset Search</button>
        <button className={'p-2 border-2 border-black ml-6 rounded-lg'} onClick={getAdvocates} disabled={loading}>
          {loading ? "Loading..." : "Refresh Data"}
        </button>
      </div>
      <br/>
      <br/>
      {getAdvocateTable()}
    </main>
  );
}
