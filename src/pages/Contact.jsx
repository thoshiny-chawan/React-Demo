import { useForm } from "react-hook-form";
import Input from "../components/Input";
import { useState, memo, useMemo } from "react";


const ContactTips = memo(function ContactTips() {
  console.log("ContactTips rendered");
 
  return (
    <div className="contact-tips">
      <h3>Contact Tips</h3>
      <p>Enter a valid email.</p>
      <p>Include a clear message.</p>
      <p>Check your details before submitting.</p>
    </div>
  );
});
 
function Contact() {
    const [submittedData,setSubmittedData] =useState([]);
    console.log("constac renders"); 

 
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors }
  } = useForm();

  const message = watch("message", "");

    const remainingCharacters = useMemo(() => {
    console.log("Character calcu run");
    return 200 - message.length;
  },[message]);

//   const remainingCharacters = (() => {
//     console.log("Character calcu run");
//     return 200 - message.length;
//   })();
 
function onSubmit(data) {
    // console.log("Contact Details:", data);
    // alert("Form submitted successfully!");
    const alreadyExists = submittedData.some(
        (user) => user.name.trim() === data.name.trim() && 
        user.email.trim() === data.email.trim());
    if(alreadyExists){
        alert("This data is already submitted!");
        return;
    }
    setSubmittedData((previousData) => [...previousData, data]);

    console.log("Contact Details:",data);
    alert("Form submitted successfully!");

    reset();
    
}
    
  return (
    <div className="contact-form">
 
      <h2>Contact Form</h2>
 
      <form onSubmit={handleSubmit(onSubmit)}>
 
        <Input
          type="text"
          placeholder="Enter your name"
          className={errors.name ? "form-input error-input":"form-input"}
          {...register("name", {
            required: "Name is required"
          })}
        />
 
        {errors.name && (
          <p className="error-message">{errors.name.message}</p>
        )}
 

        <Input
          type="email"
          placeholder="Enter your email"
          className={errors.email ? "form-input error-input":"form-input"}
          {...register("email", {
            required: "Email is required"
          })}
        />
 
        {errors.email && (
          <p className="error-message">{errors.email.message}</p>
        )}
        <Input 
        type="tel"
        placeholder="Enter your phone"
        className={errors.phone ? "form-input error-input" : "form-input"}
        {...register("phone",{required:"Phone number is required",
            pattern:{
                value: /^[0-9]{10}$/,
                message:"Enter valid 10-digit phone number"
            }
        })}
        />
        {errors.phone && <p className="error-message">{errors.phone.message}</p>}

        <textarea placeholder="Enter your message"
        maxLength={200}
        className={errors.message ? "form-input error-input": "form-input"}{
            ...register("message",{
                required: "Message is required",
                minLength:{
                    value:10,
                    message: "Message must contain at least 10 characters"
                },
                maxLength:{
                    value:200,
                    message:"Maximum 200 characters allowed"
                }
                
            })
        }
        />
        {errors.message && <p className="error-message">{errors.message.message}</p>}

        <p>{message.length}/200 Characters</p>

        <button type="submit">Submit</button>
        <ContactTips />
 
      </form>
 
    </div>
  );
}
 
export default Contact;

