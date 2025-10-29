// ResumeBuilder.js
import React, { useState, useRef } from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// ====== STYLES ======
const neonGlow = keyframes`
  0% { box-shadow: 0 0 5px #a855f7, 0 0 10px #ec4899, 0 0 20px #a855f7; }
  50% { box-shadow: 0 0 20px #a855f7, 0 0 40px #ec4899, 0 0 60px #a855f7; }
  100% { box-shadow: 0 0 5px #a855f7, 0 0 10px #ec4899, 0 0 20px #a855f7; }
`;

const Container = styled.div`
  padding: 2rem;
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  min-height: 100vh;
  color: white;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  background: linear-gradient(90deg, #a855f7, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  text-align: center;
  margin-bottom: 2rem;
  color: #ddd;
`;

const FullWidthSection = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
`;

const FormSection = styled.div`
  max-width: 600px;
  width: 100%;
`;

const TemplatesSection = styled.div`
  max-width: 800px;
  width: 100%;
  text-align: center;
`;

const Form = styled.form`
  display: grid;
  gap: 1rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border-radius: 6px;
  border: none;
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  color: white;
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  border-radius: 6px;
  border: none;
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  color: white;
`;

const CarouselWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 350px;
  margin-bottom: 1rem;
`;

const ArrowButton = styled.button`
  background: none;
  color: white;
  font-size: 2rem;
  border: none;
  cursor: pointer;
  z-index: 2;
`;

const TemplateCard = styled(motion.div)`
  position: absolute;
  width: 200px;
  height: 280px;
  background: #222;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  animation: ${(props) => props.active && neonGlow} 2s infinite alternate;
`;

const TemplateImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const TemplateName = styled.p`
  margin-top: 10px;
  font-weight: bold;
`;

const ActionButton = styled.button`
  margin-top: 1rem;
  background: linear-gradient(to right, #a855f7, #ec4899);
  padding: 0.7rem 1.2rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: white;
  font-size: 1rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #a855f7, 0 0 40px #ec4899;
  }
`;

const PreviewContainer = styled.div`
  margin-top: 2rem;
  text-align: center;
  border: 2px dashed rgba(255, 255, 255, 0.2);
  padding: 1rem;
  border-radius: 8px;
`;

// ====== COMPONENT ======
export default function ResumeBuilder() {
  const templates = [
    { id: 1, name: "Template 1", img: "/templates/template5.jpg" },
    { id: 2, name: "Template 2", img: "/templates/template2.jpg" },
    { id: 3, name: "Template 3", img: "/templates/template9.jpg" },
    { id: 4, name: "Template 4", img: "/templates/template4.jpg" },
    { id: 6, name: "Template 5", img: "/templates/template6.jpg" },
    { id: 7, name: "Template 6", img: "/templates/template7.jpg" },
    { id: 8, name: "Template 7", img: "/templates/template8.jpg" },
    { id: 10, name: "Template 8", img: "/templates/template10.jpg" },
  ];

  const [current, setCurrent] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const previewRef = useRef(); // 🔹 for capturing preview

  const handleNext = () => setCurrent((prev) => (prev + 1) % templates.length);
  const handlePrev = () => setCurrent((prev) => (prev - 1 + templates.length) % templates.length);
  const handleSelect = (index) => setCurrent(index);

  const handleTemplateSelection = () => {
    setSelectedTemplate(templates[current]);
    alert(`You selected: ${templates[current].name}`);
  };

  const handleCreateResume = () => {
    if (!selectedTemplate) {
      alert("Please select a template before creating your resume.");
      return;
    }
    alert(`Generating resume with ${selectedTemplate.name}...`);
  };

  const handlePreview = () => {
    if (!selectedTemplate) {
      alert("Please select a template before previewing.");
      return;
    }
    setShowPreview(true);
  };

  const handleDownload = async () => {
    if (!selectedTemplate) {
      alert("Please select a template before downloading.");
      return;
    }

    if (!previewRef.current) return;

    const canvas = await html2canvas(previewRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${selectedTemplate.name}.pdf`);
  };

  return (
    <Container>
      <Title>AI Resume Builder</Title>
      <Subtitle>Fill your details, choose a template & let AI build your perfect resume.</Subtitle>

      {/* === TEMPLATE SECTION FIRST === */}
      <FullWidthSection>
        <TemplatesSection>
          <h2>Choose Template</h2>
          <CarouselWrapper>
            <ArrowButton onClick={handlePrev}>{"<"}</ArrowButton>
            {templates.map((template, index) => {
              const position = (index - current + templates.length) % templates.length;
              let xOffset = 0, scale = 1, zIndex = 0;

              if (position === 0) {
                scale = 1.2;
                zIndex = 3;
              } else if (position === 1) {
                xOffset = 220;
                scale = 0.9;
                zIndex = 2;
              } else if (position === templates.length - 1) {
                xOffset = -220;
                scale = 0.9;
                zIndex = 2;
              }

              return (
                <TemplateCard
                  key={template.id}
                  active={position === 0}
                  style={{ zIndex }}
                  animate={{ x: xOffset, scale, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => handleSelect(index)}
                >
                  <TemplateImage src={template.img} alt={template.name} />
                </TemplateCard>
              );
            })}
            <ArrowButton onClick={handleNext}>{">"}</ArrowButton>
          </CarouselWrapper>
          <TemplateName>{templates[current].name}</TemplateName>
          <ActionButton onClick={handleTemplateSelection}>
            Select This Template
          </ActionButton>
        </TemplatesSection>
      </FullWidthSection>

      {/* === FORM SECTION BELOW === */}
      <FullWidthSection>
        <FormSection>
          <h2>Your Information</h2>
          <Form>
            <Input placeholder="Name*" />
            <Input placeholder="Email*" />
            <Input placeholder="Contact*" />
            <Input placeholder="Address" />
            <Input placeholder="LinkedIn (optional)" />
            <Input placeholder="GitHub (optional)" />
            <Input placeholder="Qualification" />
            <Input placeholder="Experience" />
            <Input placeholder="Projects (optional)" />
            <Input placeholder="Skills" />
            <Input placeholder="Achievements (optional)" />
            <Input placeholder="Certifications (optional)" />
            <TextArea rows="3" placeholder="Job Description (optional)" />
          </Form>
          <div style={{ marginTop: "1.5rem" }}>
            <ActionButton onClick={handleCreateResume}>Create Resume</ActionButton>
            <ActionButton style={{ marginLeft: "10px" }} onClick={handlePreview}>
              Preview
            </ActionButton>
            <ActionButton style={{ marginLeft: "10px" }} onClick={handleDownload}>
              Download
            </ActionButton>
          </div>
        </FormSection>
      </FullWidthSection>

      {/* === LIVE PREVIEW BELOW FORM === */}
      {showPreview && selectedTemplate && (
        <PreviewContainer ref={previewRef}>
          <h3>Preview: {selectedTemplate.name}</h3>
          <TemplateImage src={selectedTemplate.img} alt="Preview" />
          <p style={{ marginTop: "1rem", color: "#ccc" }}>
            This is how your final resume will look with the chosen template.
          </p>
        </PreviewContainer>
      )}
    </Container>
  );
}
