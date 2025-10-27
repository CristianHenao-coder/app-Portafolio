
export interface Project {
    link: string;
    title: string,
    description:string,
    image: string, 
    language:string
}


export interface ContactForm {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: number | null;
  message: string;
}
