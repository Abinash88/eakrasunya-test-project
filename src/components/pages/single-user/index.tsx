"use client";

import Link from "next/link";
import styled from "styled-components";
import { User } from "../home";
import { useEffect, useState } from "react";
import ErrorBox from "@/components/error-box";
import { notFound } from "next/navigation";

export default function SingleUser({ id }: { id: string }) {
  const [data, setData] = useState<User>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [doesFound, setDoesFound] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "GET",
        cache: "no-cache",
      });

      if (!res.ok) throw new Error("Something Went Wrong");
      const data: User[] = await res.json();
      const filterData: User | undefined = data?.find(
        (item) => String(item?.id) === String(id)
      );
      if (filterData) {
        setData(filterData);
      } else {
        setDoesFound(true);
      }
    } catch (err) {
      setError(true);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if(doesFound) return notFound()

  return error ? (
    <ErrorBox />
  ) : loading ? (
    <LoadingContainer>
      <p>Loading...</p>
    </LoadingContainer>
  ) : (
    <div>
      <Container>
        <InnerContainer>
          <Link href={"/"}>
            <BackLink>Back</BackLink>
          </Link>
        </InnerContainer>
        <DataContainer>
          <div className="p-2 flex items-center justify-between text-left shadow">
            <div className="">
              <div className="">
                <h2 className="text-xl font-medium mb-2">{data?.name}</h2>
                <p className="text-dark-400 pr-5">{data?.email}</p>
              </div>
            </div>
            <div className="">
              <p>
                {data?.address.city} {", "} {data?.address?.street}
              </p>
              <p>Phone: {data?.phone}</p>
              <p>website: {data?.website}</p>
            </div>
          </div>
        </DataContainer>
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
`;

const DataContainer = styled.div`
  display:flex:
  flex-direction:column;
  gap:5px;  
`;

const InnerContainer = styled.div`
  display: flex;
  justify-content: start;
`;

const BackLink = styled.p`
  margin-bottom: 10px;
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #7d838c;
  text-align: center;

  &:hover {
    background-color: #e2e3e4;
  }
`;

const Container = styled.div`
  color: black;
  margin: 40px auto;
  padding: 10px;
  max-width: 1300px;
`;
