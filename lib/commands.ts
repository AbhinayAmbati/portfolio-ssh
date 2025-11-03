import { CommandResult } from '@/types';
import { api } from './api';

export const commands = {
  help: (): CommandResult => ({
    output: [
      '',
      '📋 Available Commands:',
      '',
      '  help                         Show this help message',
      '  whoami                       Display information about Abhinay',
      '  sudo get projects            List all projects',
      '  sudo view project <name>     View specific project details',
      '  sudo code <project-name>     View project repository',
      '  sudo open <project-name>     Open project live demo',
      '  sudo get skills              List all skills',
      '  sudo get certifications      Show certifications',
      '  sudo get resume              Download resume',
      '  open resume                  Open resume in new tab',
      '  sudo contact                 Show contact information',
      '  sudo hire_abhinay            Hire Abhinay Ambati',
      '  clear                        Clear terminal screen',
      '  exit                         Exit the terminal',
      '',
    ],
  }),

  whoami: (): CommandResult => ({
    output: [
      '',
      '╔════════════════════════════════════════════════════════╗',
      '║                   ABHINAY AMBATI                       ║',
      '╚════════════════════════════════════════════════════════╝',
      '',
      '🚀 Full-Stack Developer | Cloud Enthusiast | Problem Solver',
      '',
      '📍 Location: India',
      '💼 Open to: Full-time opportunities',
      '🎯 Focus: Building scalable web applications',
      '',
      '🔧 Tech Stack:',
      '   • Frontend: React.js, Next.js, JavaScript, TypeScript',
      '   • Backend: Node.js, Express, Spring Boot',
      '   • Cloud: AWS, GCP',
      '   • Database: PostgreSQL, MongoDB, MySQL',
      '   • Other: CI/CD Workflows, Git, Jenkins, Docker',
      '',
      '📊 GitHub Stats:',
      '   • 1300+ contributions',
      '   • Multiple open-source projects',
      '   • Published multiple npm packages',
      '',
      '💡 "Code is poetry, bugs are just plot twists."',
      '',
    ],
  }),

  'sudo get projects': async (): Promise<CommandResult> => {
    const projects = await api.getProjects();
    
    if (projects.length === 0) {
      return {
        output: ['', '⚠️  No projects found or API unavailable.', ''],
      };
    }

    const output = [
      '',
      '📦 Projects Portfolio:',
      '',
    ];

    projects.forEach((project, index) => {
      output.push(`${index + 1}. ${project.title}`);
      output.push(`   ${project.shortDescription || project.description || 'No description available'}`);
      if (project.technologies && project.technologies.length > 0) {
        output.push(`   Tech: ${project.technologies.join(', ')}`);
      }
      if (project.sourceCodeUrl) {
        output.push(`   GitHub: ${project.sourceCodeUrl}`);
      }
      if (project.demoUrl) {
        output.push(`   Live: ${project.demoUrl}`);
      }
      output.push('');
    });

    output.push(`Total Projects: ${projects.length}`);
    output.push('');
    output.push('💡 Tip: Use "sudo view project <name>" for details');
    output.push('');

    return { output };
  },

  'sudo get skills': async (): Promise<CommandResult> => {
    const skills = await api.getSkills();
    
    if (skills.length === 0) {
      return {
        output: ['', '⚠️  No skills found or API unavailable.', ''],
      };
    }

    const output = [
      '',
      '🛠️  Skills & Technologies:',
      '',
    ];

    // Group skills by category
    const categorized: { [key: string]: typeof skills } = {};
    skills.forEach((skill) => {
      const category = skill.category || 'Other';
      if (!categorized[category]) {
        categorized[category] = [];
      }
      categorized[category].push(skill);
    });

    Object.entries(categorized).forEach(([category, categorySkills]) => {
      output.push(`📂 ${category}:`);
      categorySkills.forEach((skill) => {
        const proficiency = skill.proficiency ? ` (${skill.proficiency})` : '';
        output.push(`   • ${skill.name}${proficiency}`);
      });
      output.push('');
    });

    return { output };
  },

  "sudo get certifications": async (): Promise<CommandResult> => {
    const certs = await api.getCertifications();
    
    if (certs.length === 0) {
      return {
        output: ['', '⚠️  No certifications found or API unavailable.', ''],
      };
    }

    const output = [
      '',
      '🎓 Certifications:',
      '',
    ];

    certs.forEach((cert, index) => {
      output.push(`${index + 1}. ${cert.title}`);
      output.push(`   Issuer: ${cert.issuer}`);
      
      // Format the date nicely
      const issueDate = new Date(cert.issueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      output.push(`   Issued: ${issueDate}`);
      
      if (cert.expiryDate) {
        const expiryDate = new Date(cert.expiryDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
        output.push(`   Expires: ${expiryDate}`);
      }
      
      if (cert.credentialUrl) {
        output.push(`   Verify: ${cert.credentialUrl}`);
      }
      
      output.push('');
    });

    return { output };
  },

  'sudo get resume': (): CommandResult => {
    // Trigger resume download
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Abhinay_Ambati_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    return {
      output: [
        '',
        '📄 Downloading resume....',
        '',
        '✅ Resume download started!',
        '',
        '💡 Check your downloads folder',
        '',
      ],
    };
  },

  'sudo contact': (): CommandResult => ({
    output: [
      '',
      '📬 Contact Information:',
      '',
      '┌─────────────────────────────────────────────┐',
      '│  📧 Email: abhinayambati4@gmail.com         │',
      '│  🔗 LinkedIn: linkedin.com/in/abhinayambati │',
      '│  🐙 GitHub: github.com/AbhinayAmbati        │',
      '│  🌐 Website: abhinayambati.codes            │',
      '└─────────────────────────────────────────────┘',
      '',
      '💬 Feel free to reach out for:',
      '   • Job opportunities',
      '   • Collaboration on projects',
      '   • Technical discussions',
      '   • Open source contributions',
      '',
    ],
  }),

  'sudo hire_abhinay': (): CommandResult => ({
    output: [
      '',
      '╔═══════════════════════════════════════════════════════════════════╗',
      '║              🎉 HIRING MODE ACTIVATED 🎉                         ║',
      '╚═══════════════════════════════════════════════════════════════════╝',
      '',
      '✨ Congratulations! You\'ve discovered the secret command!',
      '',
      '� Why You Should Hire Me:',
      '',
      '🏗️  Proven Builder, Not Just a Learner',
      '    I\'ve built 10+ real-world projects — from secure fintech apps',
      '    to full-stack systems — proving I can turn ideas into reliable,',
      '    production-ready products.',
      '',
      '⚡ Strong Technical Depth',
      '    Skilled in Next.js, React Native, Node.js, Appwrite, Docker,',
      '    Jenkins, and AWS, with solid fundamentals in system design',
      '    and cloud computing.',
      '',
      '🔐 Security-Focused Mindset',
      '    Published an npm package that enhances JWT security by binding',
      '    tokens to browser fingerprints, preventing stolen-token misuse.',
      '',
      '📊 Consistent & Reliable Performer',
      '    With over 1,000 GitHub contributions, I\'ve maintained a strong',
      '    track record of consistent learning, shipping, and collaboration.',
      '',
      '🚀 Fast Learner & Team Player',
      '    Currently interning as a Full-Stack Mobile Developer, I adapt',
      '    quickly, communicate clearly, and thrive in teams that build',
      '    impactful software.',
      '',
      '💼 Ready for immediate start!',
      '📧 Contact: Use "sudo contact" command',
      '',
    ],
  }),

  clear: (): CommandResult => ({
    output: ['__CLEAR__'],
  }),

  exit: (): CommandResult => ({
    output: [
      '',
      '👋 Shutting down Abhinay CLI...',
      '',
      'Saving session...',
      'Closing connections...',
      '',
      '✨ Thanks for visiting!',
      '📬 Stay in touch: github.com/abhinayambati',
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  See you soon! Type any command to restart.',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
    ],
  }),
};

export const getCommandHandler = (input: string): (() => Promise<CommandResult> | CommandResult) | null => {
  const trimmedInput = input.trim();
  
  console.log('Looking for command:', trimmedInput);
  console.log('Available commands:', Object.keys(commands));
  
  // Exact matches
  if (commands[trimmedInput as keyof typeof commands]) {
    console.log('Found exact match:', trimmedInput);
    return commands[trimmedInput as keyof typeof commands];
  }
  
  console.log('No exact match found for:', trimmedInput);
  
  // Handle "sudo view project <name>"
  if (trimmedInput.startsWith('sudo view project ')) {
    const projectName = trimmedInput.substring('sudo view project '.length).trim();
    
    if (!projectName) {
      return () => ({
        output: [
          '',
          '❌ Error: Please specify a project name',
          '',
          '💡 Usage: sudo view project <name>',
          '💡 Example: sudo view project portfolio',
          '',
        ],
      });
    }
    
    return async () => {
      try {
        const projects = await api.getProjects();
        const project = projects.find(p => 
          p.title.toLowerCase().includes(projectName.toLowerCase()) ||
          p.slug?.toLowerCase().includes(projectName.toLowerCase())
        );
        
        if (!project) {
          return {
            output: [
              '',
              `❌ Project "${projectName}" not found`,
              '',
              '💡 Use "sudo get projects" to see all available projects',
              '',
            ],
          };
        }
        
        const output = [
          '',
          `📦 ${project.title}`,
          '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '',
          `📝 Description:`,
          `   ${project.description || 'No description available'}`,
          '',
        ];
        
        if (project.technologies && project.technologies.length > 0) {
          output.push('🔧 Technologies:');
          project.technologies.forEach(tech => {
            output.push(`   • ${tech}`);
          });
          output.push('');
        }
        
        if (project.category) {
          output.push(`📁 Category: ${project.category}`);
        }
        
        if (project.sourceCodeUrl) {
          output.push(`🔗 GitHub: ${project.sourceCodeUrl}`);
        }
        
        if (project.demoUrl) {
          output.push(`🌐 Live Demo: ${project.demoUrl}`);
        }
        
        if (project.featured) {
          output.push(`⭐ Featured Project`);
        }
        
        output.push('');
        
        return { output };
      } catch (error) {
        return {
          output: [
            '',
            '❌ Error fetching project details',
            '',
            `   ${error instanceof Error ? error.message : 'Unknown error'}`,
            '',
          ],
        };
      }
    };
  }
  
  // Handle "sudo open <project-name>"
  if (trimmedInput.startsWith('sudo open ')) {
    const projectName = trimmedInput.substring('sudo open '.length).trim();
    
    if (!projectName) {
      return () => ({
        output: [
          '',
          '❌ Error: Please specify a project name',
          '',
          '💡 Usage: sudo open <project-name>',
          '💡 Example: sudo open portfolio',
          '',
        ],
      });
    }
    
    return async () => {
      try {
        const projects = await api.getProjects();
        const project = projects.find(p => 
          p.title.toLowerCase().includes(projectName.toLowerCase()) ||
          p.slug?.toLowerCase().includes(projectName.toLowerCase())
        );
        
        if (!project) {
          return {
            output: [
              '',
              `❌ Project "${projectName}" not found`,
              '',
              '💡 Use "sudo get projects" to see all available projects',
              '',
            ],
          };
        }
        
        if (project.demoUrl) {
          // Open the live demo in a new tab
          window.open(project.demoUrl, '_blank');
          
          return {
            output: [
              '',
              `🚀 Opening live demo for "${project.title}"...`,
              '',
              `🌐 URL: ${project.demoUrl}`,
              '',
              '✅ Project opened in new tab!',
              '',
            ],
          };
        } else {
          return {
            output: [
              '',
              `📦 ${project.title}`,
              '',
              '❌ Sorry, there is no live demo available for this project.',
              '',
              ...(project.sourceCodeUrl 
                ? ['💡 You can view the source code instead:', `   ${project.sourceCodeUrl}`, ''] 
                : ['💡 Use "sudo view project <name>" to see project details', '']),
            ],
          };
        }
      } catch (error) {
        return {
          output: [
            '',
            '❌ Error fetching project information',
            '',
            `   ${error instanceof Error ? error.message : 'Unknown error'}`,
            '',
          ],
        };
      }
    };
  }
  
  // Handle "sudo code <project>"
  if (trimmedInput.startsWith('sudo code ')) {
    const projectName = trimmedInput.substring('sudo code '.length).trim();
    
    if (!projectName) {
      return () => ({
        output: [
          '',
          '❌ Error: Please specify a project name',
          '',
          '💡 Usage: sudo code <project>',
          '💡 Example: sudo code portfolio',
          '',
        ],
      });
    }
    
    return async () => {
      try {
        const projects = await api.getProjects();
        const project = projects.find(p => 
          p.title.toLowerCase().includes(projectName.toLowerCase()) ||
          p.slug?.toLowerCase().includes(projectName.toLowerCase())
        );
        
        if (!project) {
          return {
            output: [
              '',
              `❌ Project "${projectName}" not found`,
              '',
              '💡 Use "sudo get projects" to see all available projects',
              '',
            ],
          };
        }
        
        // Open GitHub repo if available
        if (project.sourceCodeUrl) {
          window.open(project.sourceCodeUrl, '_blank');
          return {
            output: [
              '',
              `� Opening ${project.title}...`,
              '',
              `✅ GitHub repository opened in new tab!`,
              `🔗 ${project.sourceCodeUrl}`,
              '',
            ],
          };
        } else {
          return {
            output: [
              '',
              `⚠️  No GitHub repository available for "${project.title}"`,
              '',
              project.demoUrl ? `💡 Try visiting the live demo: ${project.demoUrl}` : '',
              '',
            ],
          };
        }
      } catch (error) {
        return {
          output: [
            '',
            '❌ Error opening project',
            '',
            `   ${error instanceof Error ? error.message : 'Unknown error'}`,
            '',
          ],
        };
      }
    };
  }
  
  return null;
};
