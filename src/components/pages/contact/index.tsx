"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import styled from "styled-components";

type FormTypes = {
  name: string;
  email: string;
  message: string;
};

export default function ContactForm() {

    const form = useForm<FormTypes>();
    const [submitted, setSubmitted] = useState(false)

  const onSubmit = (data: FormTypes) => {
    console.log(data);
    setSubmitted(true)
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
        setSubmitted(false)
    }, 3000);
    return () => clearTimeout(timeout)
  }, [submitted])
  return (
    <Container>
      <H2Text>Message Form</H2Text>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer>
        <div className="flex flex-col gap-2">
          <Input
            placeholder="User name"
            {...form.register("name", { required: "Name is required", min: 3 })}
          />
          {form.formState.errors.email && (
            <span className="text-red-600 text-sm">
              {form.formState.errors?.name?.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Input
            placeholder="email"
            {...form.register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
          />
          {form.formState.errors.email && (
            <span className="text-red-600 text-sm">
              {form.formState.errors.email?.message}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <TextArea
            placeholder="message"
            {...form.register("message", {
              required: "Minimum length of message is 10",
              min: 10,
            })}
          />
          {form.formState.errors.message && (
            <span className="text-red-600 text-sm">
              {form.formState.errors.message?.message}
            </span>
          )}
        </div>
        <Button>
          Submit
        </Button>
        </FormContainer>
          {submitted && <SuccessPopup>
                    Form submitted successfully
            </SuccessPopup>}
      </form>
    </Container>
  );
}

const SuccessPopup = styled.div`
    position:absolute;
    bottom:200px;
    left:50%
    transform:translateX(-50%);
    padding:10px 30px;
    background-color:#eaecea;
    color:#028816;
    border-radius:5px;
`

const Button = styled.button`
  border:1px solid #93989f; 
  color:black;
  padding:10px 20px;
  border-radius:10px;
  margin-top:20px;
  cursor:pointer;

  &:hover {
    background:#ededee;
  }
`

const FormContainer = styled.div`
  display:flex;
  gap:8px;
  flex-direction:column;
  padding:10px;

`

const H2Text = styled.h2`
  color:black;
  font-weight:700;
  margin-bottom:10px;
  text-align:center;
  font-size:24px
`

const Container = styled.div`
  max-width: 1000px;
  width: 100%;
  margin: auto;
`;

const TextArea = styled.input`
  border: 1px solid #5d646f;
  padding: 4px 8px;
  border-radius: 8px;
  color: gray;
  &::placeholder {
    color: #888;
    font-size:15px
  }  
`;

const Input = styled.input`
  border: 1px solid #5d646f;
  padding: 4px 8px;
  border-radius: 8px;
  color: gray;
&::placeholder {
    color: #888;
    font-size:15px
  }   
`;
