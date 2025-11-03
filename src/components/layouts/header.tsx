"use client"

import Link from 'next/link';
import styled from 'styled-components';

export default function Header() {
  return (
    <HeaderContainer>
        <Link href={'/'}>
            <LinkText>Home</LinkText>
        </Link>
         <Link href={'/contact'}>
            <LinkText>Contact</LinkText>
        </Link>
    </HeaderContainer>
  )
}


const LinkText = styled.p`
    color :#0b2651;
    text-size:18px;
    text-align:center;
    font-weight:600;

    &:hover{
        text-decoration:underline
    }
`

const HeaderContainer = styled.div`
    max-width:1300px;
    margin:10px auto;
    display:flex;
    padding:10px;
    gap:20px;
    justify-content:center;
    align-items:center;

`
