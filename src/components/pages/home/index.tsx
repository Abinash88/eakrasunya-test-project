"use client";

import styled from "styled-components";
import Link from "next/link";
import ErrorBox from "@/components/error-box";
import { useEffect, useState } from "react";

export type User = {
  name: string;
  email: string;
  strCategoryDescription: string;
  id: string;
  address: { city: string; street: string };
  website: string;
  phone: string;
};

export default function Home() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "GET",
            cache: "no-cache",
        });
        
        if (!res.ok) throw new Error("Something went wrong.")
        const data: User[] = await res.json();
        setData(data);
    }catch(err){
        setError(true)
    }
    setLoading(false)
  };
  

  useEffect(() =>{
    fetchData()
  },[])

  return (
    <div>
      <Container>
        <InnerContainer>
          {error ? 
          <ErrorBox/>
          :loading ? 
            <LoadingContainer>
                <p>Loading...</p>
            </LoadingContainer>
            :
            data?.map((user, i) => {
              return (
                <Link
                  key={i}
                  className="hover:bg-gray-50"
                  href={`/user/${user?.id}/`}
                >
                  <SingleUserContainer>
                    <div className="">
                      <div className="">
                        <h2 className="text-xl font-medium mb-2">
                          {user?.name}
                        </h2>
                        <p className="text-dark-400 pr-5">{user?.email}</p>
                      </div>
                    </div>
                    <div className="">
                      {user?.address.city} {", "} {user?.address?.street}
                    </div>
                  </SingleUserContainer>
                </Link>
              );
            })}
        </InnerContainer>
      </Container>
    </div>
  );
}

 const LoadingContainer = styled.div`
    width:100%;
    height:500px:
    display:flex:
    justify-content:center; 
    text-align:center;
    font-size:18px;
`

const SingleUserContainer = styled.div`
  padding: 10px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  text-align: left;
  border: 1px solid #e0e0e1;
`;

const Container = styled.div`
  color: black;
  max-width: 1300px;
  margin: 30px auto;
  padding: 20px;
`;

const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width:100%;
  
`;
