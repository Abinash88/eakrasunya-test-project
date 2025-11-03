"use client"

import Link from 'next/link'
import { useParams } from 'next/navigation'
import styled from 'styled-components'

export default function NotFound() {
        const param = useParams();
        const id = param?.id
  return (
    <Container>
      <H2Container>Page Not Found</H2Container>
      <Desc>Could not find requested data with user id {id}</Desc>
      <div>
        <Link href="/">
            <Paragraph>Return Home</Paragraph>
        </Link>
      </div>
    </Container>
  )
}



const Desc = styled.p`
    margin:10px;

`

const Paragraph = styled.p`
    border:1px solid gray;
    padding:5px 10px;
    border-radius:5px;
    display:inline;

    &:hover:{
        background-color:#c7c9cc;
    }
    
`

const Container  = styled.div`
    color:black;
    text-align:center;
    justify-content:center;
    font-size:16px;
    font-weight:500
    max-width:1300px;
    margin:auto;
`

const H2Container = styled.h2`
    color:red;
    font-size:40px;
    font-weight:600
    margin-bottom:20px
`