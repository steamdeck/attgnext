import Image from 'next/image';
import React from 'react';

const BlogDetails = () => {
    return (
        <section>
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="row cs_row_gap_30 cs_gap_y_60">
            <aside className="col-xl-4 col-lg-5">
              <div className="cs_sidebar cs_style_1 cs_type_1">
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Search</h3>
                  <form action="#" className="cs_search cs_white_bg position-relative">
                    <input type="text" placeholder="Search here" />
                    <button className="cs_search_button cs_center cs_blue_bg cs_white_color">
                    <i className="bi bi-search"></i></button>
                  </form>
                </div>
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Categories</h3>
                  <ul className="cs_service_category_list cs_medium cs_mp_0">
                    <li><a href="#"><span>Pay-Per-Click (PPC)</span><span> (7)</span></a></li>
                    <li><a href="#"><span>Social Media Marketing</span><span> (4)</span></a></li>
                    <li><a href="#"><span>Email Marketing</span><span> (5)</span></a></li>
                    <li><a href="#"><span>Electrotherapy</span><span> (3)</span></a></li>
                    <li><a href="#"><span>Affiliate Marketing</span><span> (6)</span></a>
                    </li>
                  </ul>
                </div>
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Recent Posts</h3>
                  <div className="cs_recent_post_wrapper">
                    <div className="cs_recent_post">
                      <a className="cs_recent_post_thumb cs_radius_10" href="#" aria-label="Click to read post">
                      <Image src="/assets/img/latest_post_1.jpg" alt="AT Tech Global - latest post 1" width={80} height={80}   />
                      </a>
                      <div className="cs_recent_post_right">
                        <div className="cs_post_meta cs_fs_14 cs_blue_color cs_mb_9">
                          <i className="fa-solid fa-calendar-alt"></i>17 Mar, 2024
                        </div>
                        <h3 className="cs_fs_16 cs_bold mb-0">
                          <a href="#" aria-label="Click to read post">There are many vario ns of passages of</a>
                        </h3>
                      </div>
                    </div>
                    <div className="cs_recent_post">
                      <a className="cs_recent_post_thumb cs_radius_10" href="#" aria-label="Click to read post">
                      <Image src="/assets/img/latest_post_2.jpg" alt="AT Tech Global - latest post 2" width={80} height={80}   />
                      </a>
                      <div className="cs_recent_post_right">
                        <div className="cs_post_meta cs_fs_14 cs_blue_color cs_mb_9">
                          <i className="fa-solid fa-calendar-alt"></i>14 Dec, 2024
                        </div>
                        <h3 className="cs_fs_16 cs_bold mb-0">
                          <a href="#" aria-label="Click to read post">There are many vario ns of passages of</a>
                        </h3>
                      </div>
                    </div>
                    <div className="cs_recent_post">
                      <a className="cs_recent_post_thumb cs_radius_10" href="#" aria-label="Click to read post">
                     <Image src="/assets/img/latest_post_3.jpg" alt="AT Tech Global - latest post 3" width={80} height={80}   />
                      </a>
                      <div className="cs_recent_post_right">
                        <div className="cs_post_meta cs_fs_14 cs_blue_color cs_mb_9">
                          <i className="fa-solid fa-calendar-alt"></i>27 Feb, 2024
                        </div>
                        <h3 className="cs_fs_16 cs_bold mb-0">
                          <a href="#" aria-label="Click to read post">There are many vario ns of passages of</a>
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <div className="cs_sidebar_tags">
                    <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Tags</h3>
                    <div className="cs_tags_links cs_fs_14 cs_heading_color">
                      <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Marketing</a>
                      <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Agency</a>
                      <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Search Engine</a>
                      <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Influencer</a>
                      <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Advertising</a>
                      <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Branding</a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
            <div className="col-xl-8 col-lg-7">
              <div className="cs_post_details">
                <Image src="/assets/img/blog-pexels/team-meeting.jpg" alt="Benefits of IT services for small businesses - team meeting (Pexels photo)" width={754} height={495}   />
                <div className="cs_post_meta_wrapper cs_mb_4">
                  <div className="cs_post_meta">
                    <span className="cs_blue_color"><i className="bi bi-calendar-check-fill"></i></span>
                    <span className="cs_heading_color">24 Feb, 2024</span>
                  </div>
                  <div className="cs_post_meta">
                    <span className="cs_blue_color"><i className="bi bi-person-fill"></i></span>
                    <span className="cs_heading_color">Admin</span>
                  </div>
                </div>
                <h2>Benefits of IT Services for Small Businesses</h2>
                <p>One of the primary benefits of managed IT services is cost savings. Small businesses typically have limited budgets and resources to dedicate to IT infrastructure and support. By working with a managed IT services provider, small businesses can leverage the providers economies of scale to access enterprise-level IT solutions at a fraction of the cost of building and maintaining an in-house IT team. Managed IT services providers also offer flexible pricing models, which allow small businesses to pay only for the services they need, when they need them.</p>
                <p>Another benefit of managed IT services is improved security and compliance. Small businesses are increasingly vulnerable to cyber attacks, and failing to comply with industry regulations can result in significant financial and legal consequences. Managed IT services providers offer advanced security solutions, such as firewalls, anti-virus software</p>
                <blockquote>
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="40" fill="#3F66EF"/>
                    <path d="M50.5 27.5C46.2812 27.5 43 30.8594 43 35C43 39.2188 46.2812 42.5 50.5 42.5C52.375 42.5 54.0938 41.7969 55.5 40.625V42.5C55.5 46.6406 52.0625 50 48 50H46.75C46.0469 50 45.5 50.625 45.5 51.25C45.5 51.9531 46.0469 52.5 46.75 52.5H48C53.4688 52.5 58 48.0469 58 42.5V35C58 30.8594 54.6406 27.5 50.5 27.5ZM50.5 40C47.6875 40 45.5 37.8125 45.5 35C45.5 32.2656 47.6875 30 50.5 30C53.2344 30 55.5 32.2656 55.5 35C55.5 37.8125 53.2344 40 50.5 40ZM30.5 27.5C26.2812 27.5 23 30.8594 23 35C23 39.2188 26.2812 42.5 30.5 42.5C32.375 42.5 34.0938 41.7969 35.5 40.625V42.5C35.5 46.6406 32.0625 50 28 50H26.75C26.0469 50 25.5 50.625 25.5 51.25C25.5 51.9531 26.0469 52.5 26.75 52.5H28C33.4688 52.5 38 48.0469 38 42.5V35C38 30.8594 34.6406 27.5 30.5 27.5ZM30.5 40C27.6875 40 25.5 37.8125 25.5 35C25.5 32.2656 27.6875 30 30.5 30C33.2344 30 35.5 32.2656 35.5 35C35.5 37.8125 33.2344 40 30.5 40Z" fill="white"/>
                  </svg>
                  Managed IT services are becoming incedingly popular among small businesses due to their numerous
                  <strong>William Benjamin</strong>
                  <small>Top Author</small>
                </blockquote>
                <p>Managed IT services providers offer access to a team of IT experts with specialized knowledge and experience in a wide range of IT solutions and technologies. This enables small businesses to leverage the expertise of the managed IT services provider to develop and implement the best IT solutions for their unique needs. It also ensures that small businesses are always up-to-date with the latest IT trends and technologies. hey proactively monitor IT systems and networks, identifying and resolving issues before they cause disruptions. They also provide regular maintenance and updates, ensuring that IT infrastructure is running at peak performance. This enables small businesses to focus on their </p>
                <div className="row cs_row_gap_30 cs_gap_y_30 cs_mb_33">
                  <div className="col-md-6 wow fadeInLeft">
                    <Image src="/assets/img/blog-pexels/dev-laptop.jpg" alt="IT services for small businesses - developer working on a laptop (Pexels photo)" width={362} height={342} className="w-100 h-100 cs_radius_15"   />
                  </div>
                  <div className="col-md-6 wow fadeInRight">
                    <Image src="/assets/img/blog-pexels/seo-analytics.jpg" alt="Managed IT services - reviewing analytics on a laptop (Pexels photo)" width={362} height={342} className="w-100 h-100 cs_radius_15"   />
                  </div>
                </div>
                <p>Quickly build covalent data after turnkey content. Distinctively reconceptualize customized growth strategies via prospective potentialities. Professionally pursue cutting-edge web-readiness vis-a-vis just in time infrastructures. Conveniently target client-based systems with turnkey sources.</p>
                <p>Collaboratively syndicate focused opportunities for interactive deliverables. Assertively initiate client-based infomediaries through collaborative mindshare create bleeding-edge meta-services</p>
                <div className="cs_post_tags wow fadeInUp">
                  <h3 className="cs_fs_16 cs_semibold mb-0">Tags</h3>
                  <div className="cs_tags_links cs_fs_14 cs_semibold cs_heading_color">
                    <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Advice</a>
                    <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Author</a>
                    <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Consulting</a>
                    <a href="#" className="cs_tag_link cs_white_bg cs_radius_5">Business</a>
                  </div>
                </div>
              </div>
              <div className="cs_height_80 cs_height_lg_60"></div>
              <div className="cs_author_card cs_radius_15 wow fadeInDown">
                <div className="cs_author_thumbnail cs_radius_15">
                  <Image src="/assets/img/post_author.jpg" alt="AT Tech Global - post author" width={189} height={189}   />
                </div>
                <div className="cs_author_info">
                  <h3 className="cs_fs_24 cs_semibold cs_mb_2">William Benjamin</h3>
                  <p className="cs_author_status cs_blue_color">Author</p>
                  <p className="cs_author_desc mb-0">Re-engineer multimedia based internal or organic sources for progressive vortals. Assertively leverage existing economically sound total linkage whereas global best practices.</p>
                </div>
              </div>
              <div className="cs_height_70 cs_height_lg_60"></div>
              <div className="cs_comments_area">
                <h2 className="cs_fs_30 cs_mb_25">03 Comments</h2>
                <ul className="cs_comment_list cs_heading_font cs_mp_0">
                  <li className="cs_comment_body position-relative">
                    <div className="cs_comment_thumbnail cs_radius_15">
                      <Image src="/assets/img/client_1.jpg" alt="AT Tech Global - client 1" width={110} height={110}   />
                    </div>
                    <div className="cs_comment_info">
                      <p className="cs_fs_14 cs_medium mb-0">15 Jun, 2024</p>
                      <h3 className="cs_fs_20 cs_semibold cs_mb_14">Daniel Adam</h3>
                      <p className="mb-0">Empower multifunctional e-commerce for prospective applications. Seamlessly productivate plug-and-play markets whereas synergistic scenarios.</p>
                      <button aria-label="Reply button" className="cs_reply_btn cs_semibold cs_blue_color">Reply</button>
                    </div>
                  </li>
                  <li className="cs_comment_body position-relative">
                    <div className="cs_comment_thumbnail cs_radius_15">
                      <Image src="/assets/img/client_2.jpg" alt="AT Tech Global - client 2" width={110} height={110}   />
                    </div>
                    <div className="cs_comment_info">
                      <p className="cs_fs_14 cs_medium mb-0">15 Jun, 2024</p>
                      <h3 className="cs_fs_20 cs_semibold cs_mb_14">Zenelia Lozhe</h3>
                      <p className="mb-0">Empower multifunctional e-commerce for prospective pplications. Seamlessly productivate plug-and-play markets.</p>
                      <button aria-label="Reply button" className="cs_reply_btn cs_semibold cs_blue_color">Reply</button>
                    </div>
                  </li>
                  <li className="cs_comment_body position-relative">
                    <div className="cs_comment_thumbnail cs_radius_15">
                      <Image src="/assets/img/client_3.jpg" alt="AT Tech Global - client 3" width={110} height={110}   />
                    </div>
                    <div className="cs_comment_info">
                      <p className="cs_fs_14 cs_medium mb-0">15 Jun, 2024</p>
                      <h3 className="cs_fs_20 cs_semibold cs_mb_14">Jhon Smith</h3>
                      <p className="mb-0">Empower multifunctional e-commerce for prospective applications. Seamlessly productivate plug-and-play markets whereas synergistic scenarios.</p>
                      <button aria-label="Reply button" className="cs_reply_btn cs_semibold cs_blue_color">Reply</button>
                    </div>
                  </li>
                </ul>
                <div className="cs_height_80 cs_height_lg_60"></div>
                <div className="cs_comment_form_wrapper cs_style_1">
                  <h3 className="cs_fs_30 cs_mb_19 wow fadeInDown">Leave a Reply</h3>
                  <form className="cs_comment_form row cs_row_gap_30 cs_gap_y_30">
                    <div className="col-sm-6">
                      <label htmlFor="name">Your Name*</label>
                      <input type="text" name="name" id="name" placeholder="Your Name" className="cs_form_field cs_radius_5" />
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="email">Your Email*</label>
                      <input type="email" name="email" id="email" placeholder="Email Address" className="cs_form_field cs_radius_5" />
                    </div>
                    <div className="col-sm-12">
                      <label htmlFor="message">Message*</label>
                      <textarea name="comment" rows={6} id="message" placeholder="Enter Your Comments" className="cs_form_field cs_radius_5"></textarea>
                    </div>
                    <div className="col-sm-12">
                      <button type="submit" aria-label="Comment submit button" className="cs_btn cs_style_1 cs_fs_14 cs_semibold text-uppercase wow fadeInUp"><span>Submit Comment</span></button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>
    );
};

export default BlogDetails;