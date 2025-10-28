'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface Testimonial {
  id: number;
  text: string;
  author: {
    name: string;
    handle: string;
    followers: string;
    avatar: string;
    verified: boolean;
    icon: string | null;
  };
}

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
  title: string;
  subtitle: string;
}

export default function TestimonialsCarousel({
  testimonials,
  title,
  subtitle
}: TestimonialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Safety check for empty testimonials
  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="w-full mx-auto px-4 md:px-0 pt-16">
        <div className="text-center">
          <h2 className="font-spaceGrotesk text-[48px] md:text-[60px] font-medium leading-[109.7%] tracking-[0%] text-[#000000CC]/80 text-center mb-4">
            {title}
          </h2>
          <p className="font-spaceGrotesk text-[16px] md:text-[18px] text-[#666666] max-w-2xl mx-auto">
            {subtitle}
          </p>
          <p className="mt-8 text-gray-500">
            No testimonials available at the moment.
          </p>
        </div>
      </div>
    );
  }

  const nextTestimonial = () => {
    setCurrentIndex(prev => {
      const maxIndex = Math.max(0, testimonials.length - 3);
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevTestimonial = () => {
    setCurrentIndex(prev => {
      const maxIndex = Math.max(0, testimonials.length - 3);
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h2 className="font-spaceGrotesk text-[48px] md:text-[60px] font-medium leading-[109.7%] tracking-[0%] text-[#000000CC]/80 text-center mb-8">
          {title}
        </h2>
        <p className="font-spaceGrotesk text-[16px] md:text-[18px] text-[#666666] max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>

      <div className="relative">
        {/* Navigation Buttons */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={prevTestimonial}
            className="w-10 h-10 rounded-lg border border-gray-200 bg-white hover:bg-white hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-gray-500 hover:text-gray-700 transition-colors duration-200" />
          </button>
          <button
            onClick={nextTestimonial}
            className="w-10 h-10 rounded-lg border border-gray-200 bg-white hover:bg-white hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5 text-gray-500 hover:text-gray-700 transition-colors duration-200" />
          </button>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
          >
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="w-1/3 flex-shrink-0 px-3">
                <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 h-[320px] flex flex-col">
                  {/* Testimonial Text */}
                  <div className="mb-6 flex-1">
                    <p
                      className="font-spaceGrotesk text-[15px] leading-[160%] text-[#111111] overflow-hidden"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 5,
                        WebkitBoxOrient: 'vertical'
                      }}
                    >
                      "{testimonial.text}"
                    </p>
                  </div>

                  {/* Author Profile */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                        <Image
                          src={testimonial.author.avatar}
                          alt={testimonial.author.name}
                          width={48}
                          height={48}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-spaceGrotesk font-semibold text-[14px] text-[#111111] truncate">
                            {testimonial.author.name}
                          </h4>
                          {testimonial.author.icon && (
                            <span className="text-sm flex-shrink-0">
                              {testimonial.author.icon}
                            </span>
                          )}
                          {testimonial.author.verified && (
                            <Badge
                              variant="secondary"
                              className="bg-yellow-100 text-yellow-800 text-xs px-1.5 py-0.5 h-4 flex-shrink-0"
                            >
                              ✓
                            </Badge>
                          )}
                        </div>
                        <p className="font-spaceGrotesk text-[12px] text-[#666666] truncate">
                          {testimonial.author.handle}
                        </p>
                        <p className="font-spaceGrotesk text-[11px] text-[#999999] truncate">
                          {testimonial.author.followers}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from(
            { length: Math.max(1, testimonials.length - 2) },
            (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer hover:scale-110 ${
                  index === currentIndex
                    ? 'bg-yellow-400 scale-110'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}
