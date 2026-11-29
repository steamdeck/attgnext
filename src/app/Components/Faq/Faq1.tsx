"use client"
import React, { useEffect, useRef, useState } from 'react';
import loadBackgroudImages from '../Common/loadBackgroudImages';
import VideoModal from '../VideoModal/VideoModal';
import Image from 'next/image';
import SchemaOrg from '../Common/SchemaOrg';

const Faq1 = () => {

    const faqContent = [
        {title:'What services does AT Tech Global offer?', content:'We offer web development, mobile app development, eCommerce builds, CRM/ERP/LMS software, SEO, PPC, social media marketing, email & WhatsApp marketing, and AI automation — with offices in Gurugram, India and Leicester, UK. 421+ projects delivered.'},
        {title:'How much does a website cost in India in 2026?', content:'A business website typically costs Rs 25,000-80,000, eCommerce Rs 60,000-3,00,000+, and custom web applications Rs 1,50,000-8,00,000+. See our 2026 pricing guide on the blog for a full Gurgaon price breakdown.'},
        {title:'Should I choose a custom website or WordPress?', content:'WordPress is cheaper upfront (Rs 30,000-60,000) and great for blogs and brochure sites. Custom development (Rs 60,000-3,00,000+) wins for performance, security and scale — and is usually cheaper over 3 years. Read our Custom vs WordPress 2026 comparison for the full TCO math.'},
        {title:'How long does a typical project take?', content:'Business websites take 2-4 weeks, eCommerce stores 4-8 weeks, and custom CRM/ERP or mobile apps 8-16+ weeks depending on scope. You get a fixed timeline with milestones before we start.'},
        {title:'Do you provide SEO and marketing after launch?', content:'Yes. Every build can include technical SEO setup, and our retainers cover ongoing SEO, PPC, social media and content — so your new site actually gets traffic and leads.'},
        {title:'Do you work with clients outside India?', content:'Yes. We serve clients across India, the UK (Leicester office), and worldwide, with overlapping work hours, weekly demos, and fixed written quotes in INR or GBP.'},
      ]; 

      const accordionContentRef = useRef(null);
      const [openItemIndex, setOpenItemIndex] = useState(-1);
      const [firstItemOpen, setFirstItemOpen] = useState(true);
    
      const handleItemClick = index => {
        if (index === openItemIndex) {
          setOpenItemIndex(-1);
        } else {
          setOpenItemIndex(index);
        }
      };
      useEffect(() => {
        if (firstItemOpen) {
          setOpenItemIndex(0);
          setFirstItemOpen(false);
        }
      }, [firstItemOpen]);

          useEffect(() => {
              loadBackgroudImages();
          }, []);
      
    const [iframeSrc, setIframeSrc] = useState('about:blank');
    const [toggle, setToggle] = useState(false);
  
    const handelClick = () => {
      setIframeSrc("https://www.youtube.com/embed/HC-tgFdIcB0");
      setToggle(!toggle);
    };
    const handelClose = () => {
      setIframeSrc('about:blank');
      setToggle(!toggle);
    };   

    return (
        <section className="position-relative overflow-hidden">
        <SchemaOrg 
          type="faq" 
          data={{ 
            faqs: faqContent.map(f => ({ question: f.title, answer: f.content })) 
          }} 
        />
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="row cs_gap_y_30 position-relative z-1">
            <div className="col-lg-5">
              <div className="cs_faq_header">
                <div className="cs_section_heading cs_style_1">
                  <p className="cs_section_subtitle cs_fs-18 cs_semibold cs_accent_color cs_mb_20 wow fadeInDown">
                    FAQ<span className="cs_shape_right"></span>
                  </p>
                  <h2 className="cs_fs_48 mb-0 wow fadeInUp">Frequently Asked Questions</h2>
                </div>
                <div className="cs_height_51 cs_height_lg_50"></div>
                <div className="cs_video_block cs_style_2 cs_center cs_bg_filed cs_radius_20 position-relative wow fadeInDown" data-background="https://placeholders.io/600/400/Frequently%20Asked%20Questions?style=photographic&seed=100">
                  <a onClick={handelClick} aria-label="Play video button" className="cs_player_btn cs_video_open cs_center cs_radius_50">
                  <span className="cs_player_btn_icon cs_center cs_blue_color"><span></span></span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="cs_accordians">

              {faqContent.map((item, index) => (
                <div key={index} className={`cs_accordian cs_style_1 ${index === openItemIndex ? "active" : "" }`} >
                  <div onClick={() => handleItemClick(index)} className="cs_accordian_head position-relative">
                    <h2 className="cs_accordian_title cs_fs_20 cs_semibold mb-0">{item.title}</h2>
                    <span className="cs_accordian_toggler cs_heading_color position-absolute"><i className="bi bi-chevron-double-right"></i></span>
                  </div>
                  <div ref={accordionContentRef} className="cs_accordian_body">
                    <p>{item.content}</p>
                  </div>
                </div>
                ))}

              </div>
            </div>
          </div>
          <div className="cs_faq_shape_1 position-absolute">
            <Image src="/assets/img/faq_shape_1.svg" alt="" width={381} height={1044}   />
          </div>
          <div className="cs_faq_shape_2 position-absolute">
            <Image src="/assets/img/faq_shape_2.svg" alt="" width={71} height={48}   />
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>

        <VideoModal
            isTrue={toggle}
            iframeSrc={iframeSrc}
            handelClose={handelClose}        
        ></VideoModal>

      </section>
    );
};

export default Faq1;