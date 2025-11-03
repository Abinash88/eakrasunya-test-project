"use client"

import styled from 'styled-components'

export default function ErrorBox() {
  return (
    <Container>
            <Error>❌ Failed to load data. Internal Server error.</Error>
    </Container>
  )
}

const Error = styled.div`
    font-size:18px;
    text-align:center;
    color:black;
`


const Container = styled.div`
    max-width:1300px;
    margin:20px auto;
    height:300px;
    display:flex;
    align-items:center;
    justify-content:center;

`