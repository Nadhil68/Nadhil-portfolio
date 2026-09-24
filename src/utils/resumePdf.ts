import { jsPDF } from 'jspdf';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function downloadResumePdf(fileName = 'Nadhil_R_Resume.pdf') {
  try {
    // 1. Try direct anchor download to the pre-generated static PDF
    const link = document.createElement('a');
    link.href = '/Nadhil_R_Resume.pdf';
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch {
    // 2. Client-side fallback generation via jsPDF
    generateClientResumePdf(fileName);
  }
}

export function generateClientResumePdf(fileName = 'Nadhil_R_Resume.pdf') {
  const doc = new jsPDF({
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 54;
  const contentWidth = pageWidth - margin * 2;
  let y = 50;

  // Header: Name
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(20, 20, 20);
  doc.text('NADHIL R', pageWidth / 2, y, { align: 'center' });

  // Contact Info
  y += 18;
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 30, 30);
  doc.text('+91 7812844176   |   nadhilnadhil68@gmail.com', pageWidth / 2, y, { align: 'center' });

  y += 15;
  doc.setTextColor(0, 51, 153);
  doc.text('www.linkedin.com/in/nadhilnadhil68   |   https://github.com/Nadhil68', pageWidth / 2, y, { align: 'center' });

  function addSectionHeader(title: string) {
    y += 24;
    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 15, 15);
    doc.text(title, margin, y);
    y += 4;
    doc.setLineWidth(1.2);
    doc.setDrawColor(20, 20, 20);
    doc.line(margin, y, margin + contentWidth, y);
    y += 14;
  }

  // Career Objective
  addSectionHeader('Career Objective');
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  const objectiveText =
    'To obtain a challenging Computer Science position where I can apply my Python, SQL, web, and full-stack skills to develop innovative solutions and contribute to organizational growth.';
  const objectiveLines = doc.splitTextToSize(objectiveText, contentWidth);
  doc.text(objectiveLines, margin, y);
  y += objectiveLines.length * 13;

  // Skills
  addSectionHeader('Skills');
  doc.setFontSize(10);
  const skillItems = [
    { label: 'Languages: ', val: 'Python | SQL.' },
    { label: 'Coursework: ', val: 'Object-Oriented Programming | Database Management Systems.' },
    { label: 'Technologies: ', val: 'HTML | CSS.' },
    { label: 'Tools: ', val: 'Eclipse | VS Code | GitHub | MySQL Workbench | Android Studio.' },
  ];

  skillItems.forEach((item) => {
    doc.setFont('times', 'bold');
    doc.setTextColor(20, 20, 20);
    doc.text(item.label, margin, y);
    const labelWidth = doc.getTextWidth(item.label);

    doc.setFont('times', 'normal');
    doc.setTextColor(50, 50, 50);
    doc.text(item.val, margin + labelWidth, y);
    y += 14;
  });

  // Education
  addSectionHeader('Education');
  doc.setFont('times', 'bold');
  doc.setTextColor(20, 20, 20);
  doc.text('M. Kumarasamy College of Engineering, Karur.', margin, y);
  doc.text('Aug 2023 – Pursuing', margin + contentWidth, y, { align: 'right' });
  y += 13;
  doc.setFont('times', 'normal');
  doc.setTextColor(50, 50, 50);
  doc.text('B.E in Computer Science and Engineering.', margin, y);
  y += 16;

  doc.setFont('times', 'bold');
  doc.setTextColor(20, 20, 20);
  doc.text('S.E.T Vidhyadevi Higher Secondary School, Thanjavur.', margin, y);
  doc.text('Apr 2022', margin + contentWidth, y, { align: 'right' });
  y += 13;
  doc.setFont('times', 'normal');
  doc.setTextColor(50, 50, 50);
  doc.text('Higher Secondary Education.', margin, y);
  y += 12;

  // Internship
  addSectionHeader('Internship');
  doc.setFont('times', 'bold');
  doc.setTextColor(20, 20, 20);
  doc.text('Front-End Developer Intern ALLY TECH | Salem.', margin, y);
  doc.text('June 15, 2026 - June 30, 2026', margin + contentWidth, y, { align: 'right' });
  y += 14;

  const internshipBullets = [
    'Developed a responsive Task Management System using HTML5, CSS3, and JavaScript, implementing CRUD operations and form validation to ensure seamless cross-device usability.',
    'Integrated frontend components with backend APIs via Git/GitHub collaboration, conducting rigorous testing to deliver project milestones on schedule.',
  ];

  internshipBullets.forEach((bullet) => {
    doc.setFont('times', 'normal');
    doc.setTextColor(40, 40, 40);
    doc.text('•', margin + 8, y);
    const split = doc.splitTextToSize(bullet, contentWidth - 24);
    doc.text(split, margin + 22, y);
    y += split.length * 13 + 3;
  });

  // Projects
  addSectionHeader('Projects');
  doc.setFont('times', 'bold');
  doc.setTextColor(20, 20, 20);
  doc.text('Foods66 (Personalized Food Recommendation)', margin, y);
  doc.text('Mar 2025 - Jul 2025', margin + contentWidth, y, { align: 'right' });
  y += 14;

  const foodsBullets = [
    'Integrated AI-driven healthy food recommendations to significantly enhance personalized user engagement.',
    'Full-Stack Developer (Python, React, TypeScript, Node.js, Express.js, Mysql, Gemini AI).',
  ];

  foodsBullets.forEach((bullet) => {
    doc.setFont('times', 'normal');
    doc.setTextColor(40, 40, 40);
    doc.text('•', margin + 8, y);
    const split = doc.splitTextToSize(bullet, contentWidth - 24);
    doc.text(split, margin + 22, y);
    y += split.length * 13 + 2;
  });

  y += 4;
  doc.setFont('times', 'bold');
  doc.setTextColor(20, 20, 20);
  doc.text('Personal Expense Tracker', margin, y);
  doc.text('Oct 2024 - Jan 2025', margin + contentWidth, y, { align: 'right' });
  y += 14;

  const expenseBullets = [
    'Built a dynamic expense tracking web application to automate financial management and optimize budgeting accuracy.',
    'Front-End Developer (PHP, MySQL, JavaScript, Chart.js).',
  ];

  expenseBullets.forEach((bullet) => {
    doc.setFont('times', 'normal');
    doc.setTextColor(40, 40, 40);
    doc.text('•', margin + 8, y);
    const split = doc.splitTextToSize(bullet, contentWidth - 24);
    doc.text(split, margin + 22, y);
    y += split.length * 13 + 2;
  });

  // Achievements
  addSectionHeader('Achievements');
  const achievements = [
    'Solved 250+ problems on Hacker Rank and 100+ on Code Chef.',
    'Participated in Hackathons, Coding contests, and Technical events, gaining practical experience in teamwork, innovation, and rapid application development.',
  ];

  achievements.forEach((ach) => {
    doc.setFont('times', 'normal');
    doc.setTextColor(40, 40, 40);
    doc.text('•', margin + 8, y);
    const split = doc.splitTextToSize(ach, contentWidth - 24);
    doc.text(split, margin + 22, y);
    y += split.length * 13 + 3;
  });

  doc.save(fileName);
}
