/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { GoogleGenAI, Chat } from '@google/genai';

function applyInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
        document.body.classList.add('light-theme');
    }
}
applyInitialTheme();

const resumeData = {
  name: "Aravind Subramanian",
  title: "Fullstack Web Developer",
  contact: {
    location: "Chennai, TN",
    email: "aravindsubbu.work@gmail.com",
    phone: "+91 (733) 88 75195",
  },
  abstract: "With over 4 years of experience in UI development, I specialize in crafting scalable full-stack applications using HTML5, CSS3, and JavaScript. I've successfully built and modernized systems, transitioning legacy Java-JSP applications to contemporary Angular (frontend) and Spring (backend) frameworks. My expertise lies in delivering robust and efficient solutions across the entire development stack.",
  technicalSkills: ["Prototyping", "User Interface Design", "Understanding User Experience", "Agile Process management", "Root-Cause Analysis", "Software Scalability", "Artifact Creation", "Responsive Web Design",],
  webFrameworks: ["JavaScript", "Angular", "WinSCP", "Jenkins", "Typescript", "Angular Material", "JSON", "Postman", "Nginx", "RxJs (NgRx)", "Sass", "SVN"],
  experience: [
    {
      role: "Full-stack Developer",
      company: "Tata Consultancy Services",
      duration: "Oct 2022 - Present",
      points: [
        "Optimised JavaScript/Java webapp to Angular and Spring Boot, increasing scalability by 65%",
        "Spearheaded and developed large-scale revamps and Qlik Sense integration projects",
        "Formulated a development strategy for the seamless integration of Qlik Sense in Angular",
        "Converted series of Thymleaf templates into pdf using htmlpdf converter in Spring Boot.",
        "Optimized redundant loops and timeouts in both Front and Backend making the Web-app scalable"
      ]
    },
    {
      role: "UI Developer",
      company: "Tata Consultancy Services",
      duration: "Jun 2021 - Sep 2022",
      points: [
        "Designed and optimised a customer facing portal, realizing a 30% performance improvement.",
        "Coordinated unit and integration testing, ensuring compliance with industry standards.",
        "Assisted in critical escalations and complexities, contributing to improvisation of success rate."
      ]
    }
  ],
  education: {
    degree: "Bachelors in Mechanical Engineering",
    university: "Anna University",
    duration: "Aug 2017 - Jun 2021",
    coursework: "Coursework in Product Lifecycle and Engineering Management."
  },
  additionalInfo: [
    "<strong>Languages:</strong> English, Hindi, Tamil.",
    "<strong>Certifications:</strong> Professional Cloud Developer (PCD) Associate Cloud Engineer (ACE).",
    "<strong>Awards/Activities:</strong> Contextual Master (2024), Special Initiative (2024), Service & Commitment (2023)",
    "<strong>Volunteering:</strong> Young Indians (CII), My Bharat (Gol)"
  ]
};

const copyIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 0 24 24" width="16px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>`;
const checkIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 0 24 24" width="16px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>`;

function parseDate(dateString: string): Date {
    if (dateString.includes('Present')) {
        return new Date();
    }
    const startDateString = dateString.split(' - ')[0];
    return new Date(startDateString);
}

function renderTimeline(experience, education) {
    const timelineItems = [
        ...experience.map(job => ({
            type: 'work',
            title: job.role,
            subtitle: job.company,
            duration: job.duration,
            details: job.points,
            date: parseDate(job.duration)
        })),
        {
            type: 'education',
            title: education.degree,
            subtitle: education.university,
            duration: education.duration,
            details: [education.coursework],
            date: parseDate(education.duration)
        }
    ];

    timelineItems.sort((a, b) => b.date.getTime() - a.date.getTime());

    const workIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>`;
    const educationIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 3L1 9l4 2.18v6.32L12 21l7-3.5V11.18L23 9 12 3zm0 13.34L6.01 13.5l-2.01.93L12 18.34l7.99-3.91-2.01-.93L12 16.34z"/></svg>`;

    return `
        <section class="section animate-on-scroll">
            <h3>My Journey</h3>
            <div class="timeline">
                ${timelineItems.map(item => `
                    <div class="timeline-item animate-on-scroll">
                        <div class="timeline-icon">
                            ${item.type === 'work' ? workIcon : educationIcon}
                        </div>
                        <div class="timeline-content">
                            <div class="item-header">
                                <h4>${item.title}</h4>
                                <span>${item.duration}</span>
                            </div>
                            <p class="item-subheader">${item.subtitle}</p>
                            <ul class="item-details">
                                ${item.details.map(point => `<li>${point}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

function renderPortfolio(data) {
    const container = document.getElementById('app-container');
    if (!container) return;

    container.innerHTML = `
        <header>
            <h1>${data.name}</h1>
            <h2>${data.title}</h2>
            <div class="contact-info">
                 <div class="contact-item">
                    <span>${data.contact.location}</span>
                </div>
                <div class="contact-item">
                    <span>${data.contact.email}</span>
                    <button class="copy-btn" data-copy="${data.contact.email}" aria-label="Copy email">
                        ${copyIcon}
                    </button>
                </div>
                <div class="contact-item">
                    <span>${data.contact.phone}</span>
                     <button class="copy-btn" data-copy="${data.contact.phone}" aria-label="Copy phone number">
                        ${copyIcon}
                    </button>
                </div>
            </div>
        </header>

        <main>
            <section class="section animate-on-scroll">
                <h3>Abstract</h3>
                <p>${data.abstract}</p>
            </section>

            <section class="section animate-on-scroll">
                <h3>Technical Skills</h3>
                <div class="skills-grid" data-stagger-children>
                    ${data.technicalSkills.map(skill => `<div class="skill-card">${skill}</div>`).join('')}
                </div>
            </section>
            
            <section class="section animate-on-scroll">
                <h3>Web Development Tools and Frameworks</h3>
                <div class="skills-grid" data-stagger-children>
                    ${data.webFrameworks.map(skill => `<div class="skill-card">${skill}</div>`).join('')}
                </div>
            </section>

            ${renderTimeline(data.experience, data.education)}

            <section class="section animate-on-scroll">
                <h3>Additional Information</h3>
                <ul class="item-details">
                    ${data.additionalInfo.map(info => `<li>${info}</li>`).join('')}
                </ul>
            </section>
        </main>
    `;
}

function createSystemInstruction(data) {
    return `You are an AI assistant for Aravind Subramanian, a Fullstack Web Developer. Your goal is to answer questions about his resume and experience in a professional and friendly manner. Use the following information to answer questions. Do not make up information. If you don't know the answer, say that the information is not available in the resume.

--- RESUME CONTENT ---
Name: ${data.name}
Title: ${data.title}
Location: ${data.contact.location}
Email: ${data.contact.email}
Phone: ${data.contact.phone}

Abstract:
${data.abstract}

Technical Skills:
${data.technicalSkills.join(', ')}

Web Development Tools and Frameworks:
${data.webFrameworks.join(', ')}

Professional Experience:
${data.experience.map(job => `
- ${job.role} at ${job.company} (${job.duration})
  - ${job.points.join('\n  - ')}
`).join('')}

Education:
- ${data.education.degree}, ${data.education.university} (${data.education.duration})
  - Coursework: ${data.education.coursework}

Additional Information:
${data.additionalInfo.map(info => `- ${info.replace(/<strong>|<\/strong>/g, '')}`).join('\n')}
--- END RESUME CONTENT ---

Now, answer the user's questions based on this information. Be concise and helpful.`;
}

async function setupChatbot() {
    const chatToggle = document.getElementById('chat-toggle');
    const chatContainer = document.getElementById('chat-container');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input') as HTMLInputElement;
    const chatMessages = document.getElementById('chat-messages');
    const suggestionsContainer = document.getElementById('chat-suggestions');
    const initialMessageEl = document.querySelector('#chat-messages .ai-message p') as HTMLElement;

    if (!chatToggle || !chatContainer || !chatClose || !chatForm || !chatInput || !chatMessages || !suggestionsContainer || !initialMessageEl) return;

    function typewriterEffect(element: HTMLElement, text: string, callback?: () => void) {
        let i = 0;
        element.innerHTML = '';
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        element.appendChild(cursor);

        function typing() {
            if (i < text.length) {
                element.insertBefore(document.createTextNode(text.charAt(i)), cursor);
                i++;
                setTimeout(typing, 30);
            } else {
                cursor.remove();
                if (callback) callback();
            }
        }
        typing();
    }
    
    function renderSuggestions() {
        const suggestions = ["What are his top skills?", "Tell me about his recent experience", "What technologies does he use?"];
        suggestionsContainer.innerHTML = suggestions.map(s => `<button class="suggestion-chip">${s}</button>`).join('');
        suggestionsContainer.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                chatInput.value = chip.textContent || '';
                chatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            });
        });
    }

    let isFirstOpen = true;
    chatToggle.addEventListener('click', () => {
        chatContainer.classList.remove('hidden');
        if (isFirstOpen) {
            isFirstOpen = false;
            const initialText = initialMessageEl.textContent || '';
            typewriterEffect(initialMessageEl, initialText, renderSuggestions);
        }
    });

    chatClose.addEventListener('click', () => chatContainer.classList.add('hidden'));

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: createSystemInstruction(resumeData),
            },
        });

        chatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const userInput = chatInput.value.trim();
            if (!userInput) return;
            
            suggestionsContainer.innerHTML = ''; // Clear suggestions

            // Display user message
            const userMessageElem = document.createElement('div');
            userMessageElem.className = 'message user-message';
            userMessageElem.innerHTML = `<p>${userInput}</p>`;
            chatMessages.appendChild(userMessageElem);

            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Display loading indicator
            const loadingElem = document.createElement('div');
            loadingElem.className = 'message loading-message';
            loadingElem.innerHTML = `<div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div>`;
            chatMessages.appendChild(loadingElem);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            try {
                const responseStream = await chat.sendMessageStream({ message: userInput });

                let fullResponse = '';
                const aiMessageElem = document.createElement('div');
                aiMessageElem.className = 'message ai-message';
                const p = document.createElement('p');
                aiMessageElem.appendChild(p);
                
                chatMessages.removeChild(loadingElem);
                chatMessages.appendChild(aiMessageElem);

                for await (const chunk of responseStream) {
                    fullResponse += chunk.text;
                    // Basic markdown for bolding and lists
                    let htmlResponse = fullResponse
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\* (.*?)(?=\n\*|\n\n|$)/g, '<li>$1</li>')
                        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
                        .replace(/\n/g, '<br>');

                    p.innerHTML = htmlResponse;
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }
            } catch (error) {
                console.error('Error sending message:', error);
                chatMessages.removeChild(loadingElem);
                const errorElem = document.createElement('div');
                errorElem.className = 'message ai-message';
                errorElem.innerHTML = `<p>Sorry, I'm having trouble connecting. Please try again later.</p>`;
                chatMessages.appendChild(errorElem);
            } finally {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        });

    } catch (error) {
        console.error("Failed to initialize Gemini AI:", error);
        chatContainer.innerHTML = '<p style="padding: 1rem; text-align: center;">AI Assistant is currently unavailable.</p>';
    }
}

function initScrollAnimations() {
    // Observer for single elements
    const singleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                singleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        singleObserver.observe(el);
    });

    // Observer for staggered children containers
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const children = container.querySelectorAll<HTMLElement>('.skill-card');
                children.forEach((child, index) => {
                    child.style.transitionDelay = `${index * 60}ms`;
                    child.classList.add('is-visible');
                });
                staggerObserver.unobserve(container);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-stagger-children]').forEach(container => {
        // Initially hide children by adding the animation class
        container.querySelectorAll<HTMLElement>('.skill-card').forEach(child => {
            child.classList.add('animate-on-scroll');
        });
        staggerObserver.observe(container);
    });
}


function addCopyToClipboardListeners() {
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', () => {
            const textToCopy = (button as HTMLElement).dataset.copy;
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const originalContent = button.innerHTML;
                    button.innerHTML = checkIcon;
                    setTimeout(() => {
                        button.innerHTML = originalContent;
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            }
        });
    });
}

function setupThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    if (!toggleButton) return;

    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio(resumeData);
    setupChatbot();
    addCopyToClipboardListeners();
    initScrollAnimations();
    setupThemeToggle();
});