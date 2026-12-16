import type { PublicHomeTestimonial } from "../../../../types/public/home/public-home-testimonial.type";

export interface ILatestTestimonialsRepository {
  findLatestTestimonials(): Promise<PublicHomeTestimonial[]>;
}