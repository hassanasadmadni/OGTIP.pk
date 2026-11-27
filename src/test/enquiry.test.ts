import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry";
const valid = { first_name: "Amina", last_name: "Khan", phone: "0300-2666363", email: "amina@example.com", interest: "LPG" };
describe("Enrollment enquiries", () => {
 it("requires a first name", () => { expect(enquirySchema.safeParse({...valid,first_name:""}).success).toBe(false); });
 it("requires a last name", () => { expect(enquirySchema.safeParse({...valid,last_name:""}).success).toBe(false); });
 it("requires a valid phone", () => { expect(enquirySchema.safeParse({...valid,phone:"abc"}).success).toBe(false); });
 it("requires a valid email", () => { expect(enquirySchema.safeParse({...valid,email:"invalid"}).success).toBe(false); });
 it("requires an area of interest", () => { expect(enquirySchema.safeParse({...valid,interest:""}).success).toBe(false); });
 it("accepts optional organization and message", () => { expect(enquirySchema.parse(valid)).toEqual(valid); });
 it("accepts every requested area of interest", () => { for(const interest of ["LPG","Oil & Gas","Technical","HSE & Safety","Professional Development","Corporate Training","Consultancy"]) expect(enquirySchema.parse({...valid,interest}).interest).toBe(interest); });
});
