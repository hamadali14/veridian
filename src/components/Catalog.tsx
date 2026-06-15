/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { BookOpen, Search, Filter, SlidersHorizontal, ArrowUpRight, GraduationCap, Clock, Award } from "lucide-react";
import { COURSES } from "../data/courses";
import { Difficulty } from "../types";
import CourseThumbnail from "./CourseThumbnail";

interface CatalogProps {
  onNavigate: (view: string, courseId?: string) => void;
}

export default function Catalog({ onNavigate }: CatalogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");

  // Get departments lists
  const departments = useMemo(() => {
    const list = new Set(COURSES.map(c => c.department));
    return ["all", ...Array.from(list)];
  }, []);

  // Filter courses based on selections
  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      // 1. Search term match
      const docString = `${course.title} ${course.shortDescription} ${course.instructor.name}`.toLowerCase();
      const matchesSearch = docString.includes(searchTerm.toLowerCase());

      // 2. Department match
      const matchesDept = selectedDepartment === "all" || course.department === selectedDepartment;

      // 3. Difficulty match
      const matchesDiff = selectedDifficulty === "all" || course.difficulty === selectedDifficulty;

      // 4. Price range match
      let matchesPrice = true;
      if (selectedPriceRange !== "all") {
        if (selectedPriceRange === "under-2000") {
          matchesPrice = course.priceEUR <= 2000;
        } else if (selectedPriceRange === "2000-3000") {
          matchesPrice = course.priceEUR > 2000 && course.priceEUR <= 3000;
        } else if (selectedPriceRange === "over-3000") {
          matchesPrice = course.priceEUR > 3000;
        }
      }

      return matchesSearch && matchesDept && matchesDiff && matchesPrice;
    });
  }, [searchTerm, selectedDepartment, selectedDifficulty, selectedPriceRange]);

  return (
    <div id="catalog-view" className="bg-transparent min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="border-b border-gray-100 pb-12 mb-12">
          <span className="text-[10px] tracking-widest uppercase font-bold text-[#C9A227] block mb-2">
            The Academic Curriculum
          </span>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-[#0B1F3A]">
            Post-Graduate Course Registry
          </h1>
          <p className="text-gray-400 text-sm mt-3 max-w-2xl font-light">
            Each syllabus here requires active logical proofs, essays, and rigorous assessments. Certification is locked behind an 80% passing grade. Select a course to examine its full syllabus, readings list, and prerequisite criteria.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="bg-white border border-gray-100/80 p-6 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] mb-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Search */}
          <div className="relative">
            <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Search Catalog</label>
            <div className="relative">
              <input
                id="catalog-search"
                type="text"
                placeholder="Topic, keyword, or faculty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-200 text-xs px-3.5 py-3 pl-9 placeholder-gray-400 focus:outline-hidden focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={14} />
            </div>
          </div>

          {/* Department */}
          <div>
            <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Academic Department</label>
            <select
              id="catalog-dept-filter"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full bg-white border border-gray-200 text-xs px-3.5 py-3 focus:outline-hidden focus:border-[#C9A227]"
            >
              <option value="all">All Departments (Spectrum)</option>
              {departments.filter(d => d !== "all").map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Rigor & Tier</label>
            <select
              id="catalog-rigor-filter"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full bg-white border border-gray-200 text-xs px-3.5 py-3 focus:outline-hidden focus:border-[#C9A227]"
            >
              <option value="all">All Difficulties</option>
              {Object.values(Difficulty).map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>

          {/* Fees */}
          <div>
            <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Tuition Schedule (EUR)</label>
            <select
              id="catalog-fee-filter"
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="w-full bg-white border border-gray-200 text-xs px-3.5 py-3 focus:outline-hidden focus:border-[#C9A227]"
            >
              <option value="all">All Tuition Schedules</option>
              <option value="under-2000">€800 – €2,000</option>
              <option value="2000-3000">€2,001 – €3,000</option>
              <option value="over-3000">€3,001 – €6,000</option>
            </select>
          </div>

        </div>

        {/* Grid Area */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-gray-200 rounded-sm">
            <p className="text-gray-400 text-sm font-light">No academic course matches your specific combination of filters.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedDepartment("all");
                setSelectedDifficulty("all");
                setSelectedPriceRange("all");
              }}
              className="text-[#C9A227] text-xs font-semibold uppercase mt-4 hover:underline cursor-pointer"
            >
              Reset curriculum parameters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                id={`course-card-${course.id}`}
                key={course.id}
                onClick={() => onNavigate("course-detail", course.id)}
                className="bg-white border border-gray-100/80 rounded-xl overflow-hidden hover:-translate-y-1 transition-all shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] hover:shadow-[0_12px_45px_-12px_rgba(11,31,58,0.12)] hover:border-[#C9A227]/40 flex flex-col cursor-pointer group"
              >
                
                {/* Course Abstract Thumbnail */}
                <CourseThumbnail courseId={course.id} department={course.department} aspectRatio="16:9" />

                {/* Main Content */}
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    
                    {/* Dept & price Row */}
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-[10px] tracking-wider uppercase font-semibold text-[#C9A227]">
                        {course.department}
                      </span>
                      <span className="text-xs font-serif font-bold text-[#0B1F3A]">
                        €{course.priceEUR.toLocaleString()}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-lg font-medium text-[#0B1F3A] line-clamp-2 leading-snug group-hover:text-[#C9A227] transition-all">
                      {course.title}
                    </h3>

                    {/* Desc */}
                    <p className="text-xs text-gray-400 font-light line-clamp-3 leading-relaxed">
                      {course.shortDescription}
                    </p>

                    {/* Faculty Profile */}
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                      <img
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full border border-gray-200 shrink-0"
                      />
                      <div>
                        <span className="text-[10px] font-medium text-gray-500 block leading-tight">{course.instructor.name}</span>
                        <span className="text-[9px] text-gray-300 block font-light">{course.instructor.title}</span>
                      </div>
                    </div>

                  </div>

                  {/* Rating / Students Enrolled */}
                  <div className="pt-6 mt-6 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-400 font-sans">
                    <span className="flex items-center gap-1 font-medium text-gray-600">
                      ★ {course.rating.toFixed(1)} <span className="text-gray-300 font-light">({course.reviews.length} reviews)</span>
                    </span>
                    <span className="block italic">{course.enrollmentsCount} scholars enrolled</span>
                  </div>

                </div>

                {/* Micro Meta Row */}
                <div className="bg-gray-50/50 border-t border-gray-100/55 p-4 px-8 text-[11px] grid grid-cols-2 text-gray-400 font-sans rounded-b-xl">
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-[#C9A227]" />
                    <span>{course.syllabus.length} Weeks duration</span>
                  </span>
                  <span className="text-right flex items-center justify-end gap-1 font-medium text-[#0B1F3A]">
                    <Award size={12} className="text-[#C9A227]" />
                    <span>Certificate issues</span>
                  </span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
