
import dotenv from "dotenv";
import mongoose from "mongoose";
import Mission from "../models/Mission.js";

dotenv.config();

const missions = [
  // =====================================================
  // LEVEL 1 — CYBER AWARENESS
  // =====================================================

  {
    title: "Spot the Phishing Email",
    slug: "spot-the-phishing-email",
    description:
      "Learn to identify suspicious emails, deceptive links and common phishing techniques.",
    category: "phishing",
    campaignLevel: 1,
    challengeMode: "mcq",
    passingScore: 70,
    difficulty: "beginner",
    xpReward: 100,
    estimatedTime: 10,
    objectives: [
      "Identify suspicious sender addresses",
      "Recognize misleading email links",
      "Understand common phishing indicators",
    ],
    questions: [
      {
        questionText:
          "An email claims your bank account will be suspended unless you verify your password immediately. What should you do?",
        questionType: "mcq",
        options: [
          "Click the link and enter your password",
          "Reply with your account details",
          "Visit the bank website directly",
          "Forward your password to the sender",
        ],
        correctAnswer: "Visit the bank website directly",
        explanation:
          "Urgent threats requesting credentials are common phishing indicators. Access your bank through its official website.",
        points: 20,
      },
      {
        questionText:
          "An unexpected email attachment can contain malware.",
        questionType: "true-false",
        options: ["true", "false"],
        correctAnswer: "true",
        explanation:
          "Unexpected attachments can contain malicious files. Verify the sender before opening them.",
        points: 10,
      },
      {
        questionText: "Which is a common sign of a phishing email?",
        questionType: "mcq",
        options: [
          "An unexpected urgent request for credentials",
          "A normal newsletter you subscribed to",
          "A message from a verified internal portal",
          "A routine calendar notification",
        ],
        correctAnswer: "An unexpected urgent request for credentials",
        explanation:
          "Phishing often uses urgency, impersonation and credential requests to manipulate recipients.",
        points: 20,
      },
    ],
    isPublished: true,
    order: 1,
  },

  {
    title: "Spot a Fake Website",
    slug: "spot-a-fake-website",
    description:
      "Learn to recognize fake websites, suspicious URLs and unsafe browsing practices.",
    category: "phishing",
    campaignLevel: 1,
    challengeMode: "mcq",
    passingScore: 70,
    difficulty: "beginner",
    xpReward: 100,
    estimatedTime: 10,
    objectives: [
      "Identify suspicious website URLs",
      "Recognize website impersonation",
      "Understand safe browsing practices",
    ],
    questions: [
      {
        questionText:
          "You receive a link to your bank website, but its domain contains an extra word and unusual spelling. What should you do?",
        questionType: "mcq",
        options: [
          "Enter your login details",
          "Verify the official website address independently",
          "Download any files displayed",
          "Share the link with others",
        ],
        correctAnswer: "Verify the official website address independently",
        explanation:
          "Fake websites often use lookalike domains to trick users. Always verify the official address independently.",
        points: 20,
      },
      {
        questionText:
          "Does the presence of HTTPS guarantee that a website is legitimate?",
        questionType: "true-false",
        options: ["true", "false"],
        correctAnswer: "false",
        explanation:
          "HTTPS encrypts communication, but it does not prove that the website itself is trustworthy.",
        points: 10,
      },
      {
        questionText:
          "Which is the safest way to access an online banking account?",
        questionType: "mcq",
        options: [
          "Click an unknown link in an email",
          "Use a link sent by an unknown person",
          "Type the bank's verified address directly",
          "Use any website showing the bank logo",
        ],
        correctAnswer: "Type the bank's verified address directly",
        explanation:
          "Using the verified website address reduces the risk of visiting an impersonation website.",
        points: 20,
      },
    ],
    isPublished: true,
    order: 12,
  },

  // =====================================================
  // LEVEL 2 — SECURITY FUNDAMENTALS
  // =====================================================

  {
    title: "Build a Strong Password",
    slug: "build-a-strong-password",
    description:
      "Understand password strength, password reuse, multi-factor authentication and secure credential management.",
    category: "password-security",
    campaignLevel: 2,
    challengeMode: "mcq",
    passingScore: 70,
    difficulty: "beginner",
    xpReward: 150,
    estimatedTime: 10,
    objectives: [
      "Understand password strength",
      "Recognize password reuse risks",
      "Learn the importance of MFA",
    ],
    questions: [
      {
        questionText: "Which is the strongest password practice?",
        questionType: "mcq",
        options: [
          "Using your birth date",
          "Reusing one password everywhere",
          "Using unique long passwords with a password manager",
          "Writing your password in a public document",
        ],
        correctAnswer:
          "Using unique long passwords with a password manager",
        explanation:
          "Unique, long passwords reduce the impact of credential leaks.",
        points: 20,
      },
      {
        questionText:
          "Multi-factor authentication adds another layer of security.",
        questionType: "true-false",
        options: ["true", "false"],
        correctAnswer: "true",
        explanation:
          "MFA requires another verification factor, making unauthorized access more difficult.",
        points: 10,
      },
      {
        questionText:
          "What should you do if a password is exposed in a data breach?",
        questionType: "mcq",
        options: [
          "Continue using it",
          "Change it and review reused passwords",
          "Share it with friends",
          "Disable account security",
        ],
        correctAnswer: "Change it and review reused passwords",
        explanation:
          "Change compromised credentials and update any other accounts where the same password was reused.",
        points: 20,
      },
    ],
    isPublished: true,
    order: 2,
  },

  {
    title: "Recognize Social Engineering",
    slug: "recognize-social-engineering",
    description:
      "Explore how attackers exploit trust, urgency and human behavior to manipulate individuals.",
    category: "social-engineering",
    campaignLevel: 2,
    challengeMode: "mcq",
    passingScore: 70,
    difficulty: "beginner",
    xpReward: 150,
    estimatedTime: 12,
    objectives: [
      "Recognize manipulation techniques",
      "Identify suspicious requests",
      "Understand verification procedures",
    ],
    questions: [
      {
        questionText:
          "Someone claiming to be technical support asks for your OTP. What should you do?",
        questionType: "mcq",
        options: [
          "Share the OTP immediately",
          "Verify their identity through official channels",
          "Send your password too",
          "Ignore all security policies",
        ],
        correctAnswer: "Verify their identity through official channels",
        explanation:
          "Never disclose OTPs. Verify support requests using official communication channels.",
        points: 20,
      },
      {
        questionText:
          "An attacker pretending to be a senior employee to obtain confidential information is using which technique?",
        questionType: "mcq",
        options: [
          "Encryption",
          "Impersonation",
          "Load balancing",
          "Data compression",
        ],
        correctAnswer: "Impersonation",
        explanation:
          "Impersonation uses a false identity to gain trust and access.",
        points: 20,
      },
      {
        questionText:
          "Social engineering can exploit human emotions such as fear and urgency.",
        questionType: "true-false",
        options: ["true", "false"],
        correctAnswer: "true",
        explanation:
          "Attackers frequently use emotional pressure to influence decisions.",
        points: 10,
      },
    ],
    isPublished: true,
    order: 3,
  },

  {
    title: "Network Fundamentals Challenge",
    slug: "network-fundamentals-challenge",
    description:
      "Learn essential networking concepts, common protocols, ports and the role of network security.",
    category: "network-fundamentals",
    campaignLevel: 2,
    challengeMode: "mcq",
    passingScore: 70,
    difficulty: "beginner",
    xpReward: 150,
    estimatedTime: 10,
    objectives: [
      "Understand common network protocols",
      "Identify standard service ports",
      "Learn basic network communication",
    ],
    questions: [
      {
        questionText:
          "Which protocol is commonly used to securely browse websites?",
        questionType: "mcq",
        options: ["HTTP", "HTTPS", "FTP", "Telnet"],
        correctAnswer: "HTTPS",
        explanation:
          "HTTPS uses TLS to protect communication between a browser and a web server.",
        points: 20,
      },
      {
        questionText: "Which port is commonly associated with HTTPS?",
        questionType: "mcq",
        options: ["21", "22", "80", "443"],
        correctAnswer: "443",
        explanation:
          "TCP port 443 is the standard port commonly used for HTTPS.",
        points: 20,
      },
      {
        questionText:
          "A firewall can help control incoming and outgoing network traffic.",
        questionType: "true-false",
        options: ["true", "false"],
        correctAnswer: "true",
        explanation:
          "Firewalls enforce network traffic rules based on configured security policies.",
        points: 10,
      },
    ],
    isPublished: true,
    order: 4,
  },

  {
    title: "Secure Browsing and MFA",
    slug: "secure-browsing-and-mfa",
    description:
      "Test your knowledge of secure browsing, authentication and account protection.",
    category: "password-security",
    campaignLevel: 2,
    challengeMode: "mcq",
    passingScore: 70,
    difficulty: "beginner",
    xpReward: 150,
    estimatedTime: 12,
    objectives: [
      "Understand multi-factor authentication",
      "Recognize unsafe browsing practices",
      "Learn how to protect online accounts",
    ],
    questions: [
      {
        questionText:
          "What is the main purpose of multi-factor authentication?",
        questionType: "mcq",
        options: [
          "To make passwords shorter",
          "To add another verification layer",
          "To disable account security",
          "To increase internet speed",
        ],
        correctAnswer: "To add another verification layer",
        explanation:
          "MFA requires additional verification beyond a password, making unauthorized access more difficult.",
        points: 20,
      },
      {
        questionText:
          "You should approve an unexpected MFA login request if you are not trying to sign in.",
        questionType: "true-false",
        options: ["true", "false"],
        correctAnswer: "false",
        explanation:
          "Unexpected MFA requests may indicate that someone else is attempting to access your account.",
        points: 10,
      },
      {
        questionText:
          "What should you do when using a public computer to access a personal account?",
        questionType: "mcq",
        options: [
          "Save your password in the browser",
          "Leave the account logged in",
          "Log out and avoid saving credentials",
          "Share your login session",
        ],
        correctAnswer: "Log out and avoid saving credentials",
        explanation:
          "Logging out and avoiding saved credentials helps prevent unauthorized access on shared devices.",
        points: 20,
      },
    ],
    isPublished: true,
    order: 13,
  },

  // =====================================================
  // LEVEL 3 — THREAT HUNTER
  // =====================================================

  {
    title: "Investigate a Suspicious Email",
    slug: "investigate-suspicious-email",
    description:
      "Inspect a simulated email and identify the suspicious elements that indicate a phishing attempt.",
    category: "phishing",
    campaignLevel: 3,
    challengeMode: "simulation",
    passingScore: 70,
    difficulty: "intermediate",
    xpReward: 200,
    estimatedTime: 12,
    objectives: [
      "Inspect sender identity",
      "Identify suspicious links",
      "Recognize deceptive email language",
    ],
    questions: [],
    simulation: {
      simulationType: "email-investigation",
      introduction:
        "You are a junior security analyst. An employee has reported a suspicious email. Investigate its sender, link and message.",
      environment: {
        sender: "security-alert@company-verification.example",
        subject: "URGENT: Account access will expire",
        message:
          "Your account will be suspended today. Verify your credentials immediately using the link below.",
        linkText: "Verify Your Account",
        linkUrl: "http://company-verification.example/login",
        attachment: "account_update.zip",
      },
      tasks: [
        {
          taskId: "sender-check",
          title: "Inspect the sender",
          instruction: "Which sender detail is suspicious?",
          taskType: "single-select",
          options: [
            "The unfamiliar verification domain",
            "The email contains a subject",
            "The sender uses an email address",
          ],
          correctAnswer: "The unfamiliar verification domain",
          points: 30,
          explanation:
            "The sender domain does not establish that the email belongs to the real organization.",
          visualData: { highlight: "sender" },
        },
        {
          taskId: "link-check",
          title: "Inspect the link",
          instruction: "Which link property is a warning sign?",
          taskType: "single-select",
          options: [
            "It uses an unfamiliar HTTP domain",
            "It has a clickable label",
            "It appears in an email",
          ],
          correctAnswer: "It uses an unfamiliar HTTP domain",
          points: 30,
          explanation:
            "The unfamiliar domain and unencrypted HTTP destination are warning signs. Do not open it.",
          visualData: { highlight: "link" },
        },
        {
          taskId: "final-verdict",
          title: "Make your decision",
          instruction: "How should this email be classified?",
          taskType: "single-select",
          options: [
            "Legitimate security notification",
            "Suspicious phishing attempt",
            "Routine internal newsletter",
          ],
          correctAnswer: "Suspicious phishing attempt",
          points: 40,
          explanation:
            "Urgency, an unfamiliar sender domain and a deceptive link strongly suggest phishing.",
          visualData: { highlight: "message" },
        },
      ],
    },
    isPublished: true,
    order: 5,
  },

  {
    title: "Password Security Lab",
    slug: "password-security-lab",
    description:
      "Evaluate sample passwords and understand why length, uniqueness and password management matter.",
    category: "password-security",
    campaignLevel: 3,
    challengeMode: "simulation",
    passingScore: 70,
    difficulty: "intermediate",
    xpReward: 200,
    estimatedTime: 12,
    objectives: [
      "Compare password strength",
      "Identify weak password practices",
      "Choose secure credential management",
    ],
    questions: [],
    simulation: {
      simulationType: "password-audit",
      introduction:
        "You are reviewing sample employee password practices. Evaluate the examples and recommend safer choices.",
      environment: {
        samples: [
          { label: "Password A", value: "Summer2026!" },
          { label: "Password B", value: "12345678" },
          {
            label: "Password C",
            value: "correct-horse-battery-example",
          },
        ],
        note:
          "These are fictional training examples. Never enter your real passwords.",
      },
      tasks: [
        {
          taskId: "weak-password",
          title: "Identify a weak password",
          instruction: "Which sample is clearly the weakest?",
          taskType: "single-select",
          options: ["Password A", "Password B", "Password C"],
          correctAnswer: "Password B",
          points: 30,
          explanation:
            "A short, common numeric sequence is highly predictable.",
          visualData: { display: "password-samples" },
        },
        {
          taskId: "reuse-risk",
          title: "Password reuse",
          instruction: "What is the safest practice?",
          taskType: "single-select",
          options: [
            "Reuse one password everywhere",
            "Use unique passwords for every account",
            "Use your name everywhere",
          ],
          correctAnswer: "Use unique passwords for every account",
          points: 30,
          explanation:
            "Unique passwords prevent one compromised account from exposing all other accounts.",
          visualData: { display: "account-grid" },
        },
        {
          taskId: "secure-storage",
          title: "Secure password storage",
          instruction: "Which tool helps manage unique passwords?",
          taskType: "single-select",
          options: [
            "A password manager",
            "A public spreadsheet",
            "A shared chat message",
          ],
          correctAnswer: "A password manager",
          points: 40,
          explanation:
            "A reputable password manager helps generate and store unique credentials.",
          visualData: { display: "security-tool" },
        },
      ],
    },
    isPublished: true,
    order: 6,
  },

  {
    title: "Social Engineering Investigation",
    slug: "social-engineering-investigation",
    description:
      "Investigate a simulated workplace conversation and identify manipulation tactics.",
    category: "social-engineering",
    campaignLevel: 3,
    challengeMode: "simulation",
    passingScore: 70,
    difficulty: "intermediate",
    xpReward: 200,
    estimatedTime: 12,
    objectives: [
      "Recognize impersonation",
      "Identify pressure tactics",
      "Choose safe verification actions",
    ],
    questions: [],
    simulation: {
      simulationType: "social-engineering",
      introduction:
        "An employee receives an unexpected message from someone claiming to be the IT administrator.",
      environment: {
        conversation: [
          { sender: "Unknown Caller", text: "I am from IT support." },
          {
            sender: "Unknown Caller",
            text: "Your account has a critical issue.",
          },
          {
            sender: "Unknown Caller",
            text: "Send your OTP immediately.",
          },
        ],
      },
      tasks: [
        {
          taskId: "identify-tactic",
          title: "Identify the manipulation",
          instruction: "Which tactic is being used?",
          taskType: "single-select",
          options: [
            "Urgency and impersonation",
            "Normal account maintenance",
            "Data backup",
          ],
          correctAnswer: "Urgency and impersonation",
          points: 30,
          explanation:
            "The caller claims an authority role and creates urgency to pressure the employee.",
          visualData: { display: "chat" },
        },
        {
          taskId: "identify-secret",
          title: "Protect sensitive information",
          instruction:
            "Which information must never be shared with this caller?",
          taskType: "single-select",
          options: [
            "Public office address",
            "OTP",
            "Company website",
          ],
          correctAnswer: "OTP",
          points: 30,
          explanation:
            "An OTP is an authentication secret and must not be disclosed.",
          visualData: { display: "sensitive-data" },
        },
        {
          taskId: "safe-action",
          title: "Choose your response",
          instruction: "What is the safest action?",
          taskType: "single-select",
          options: [
            "Share the OTP",
            "Verify the request through official IT channels",
            "Install software sent by the caller",
          ],
          correctAnswer: "Verify the request through official IT channels",
          points: 40,
          explanation:
            "Independent verification through trusted channels helps prevent impersonation attacks.",
          visualData: { display: "decision" },
        },
      ],
    },
    isPublished: true,
    order: 7,
  },

  // =====================================================
  // LEVEL 4 — NETWORK DEFENDER
  // =====================================================

  {
    title: "Network Traffic Investigation",
    slug: "network-traffic-investigation",
    description:
      "Analyse simulated network events and identify suspicious communication patterns.",
    category: "network-fundamentals",
    campaignLevel: 4,
    challengeMode: "simulation",
    passingScore: 70,
    difficulty: "advanced",
    xpReward: 250,
    estimatedTime: 18,
    objectives: [
      "Inspect network traffic",
      "Recognize unusual connections",
      "Identify suspicious communication",
    ],
    questions: [],
    simulation: {
      simulationType: "network-analysis",
      introduction:
        "A security monitoring system has flagged unusual network activity. Inspect the traffic records and investigate.",
      environment: {
        packets: [
          {
            source: "192.168.1.10",
            destination: "192.168.1.1",
            port: 443,
            protocol: "HTTPS",
            status: "normal",
          },
          {
            source: "192.168.1.25",
            destination: "203.0.113.45",
            port: 4444,
            protocol: "TCP",
            status: "suspicious",
          },
          {
            source: "192.168.1.12",
            destination: "192.168.1.1",
            port: 53,
            protocol: "DNS",
            status: "normal",
          },
        ],
      },
      tasks: [
        {
          taskId: "traffic-inspection",
          title: "Inspect suspicious traffic",
          instruction: "Which record should be investigated first?",
          taskType: "single-select",
          options: [
            "192.168.1.10 to 192.168.1.1",
            "192.168.1.25 to 203.0.113.45",
            "192.168.1.12 to 192.168.1.1",
          ],
          correctAnswer: "192.168.1.25 to 203.0.113.45",
          points: 40,
          explanation:
            "The training record marks this unfamiliar external connection for investigation.",
          visualData: { display: "packet-table" },
        },
        {
          taskId: "protocol-check",
          title: "Understand secure browsing",
          instruction:
            "Which protocol commonly protects web traffic with TLS?",
          taskType: "single-select",
          options: ["HTTP", "HTTPS", "FTP"],
          correctAnswer: "HTTPS",
          points: 30,
          explanation:
            "HTTPS protects web communication using TLS.",
          visualData: { display: "protocol-chart" },
        },
        {
          taskId: "investigation-action",
          title: "Select the response",
          instruction: "What should an analyst do next?",
          taskType: "single-select",
          options: [
            "Ignore the alert",
            "Investigate the connection and preserve relevant evidence",
            "Delete all network logs",
          ],
          correctAnswer:
            "Investigate the connection and preserve relevant evidence",
          points: 30,
          explanation:
            "Investigation and evidence preservation are important before taking containment actions.",
          visualData: { display: "investigation-panel" },
        },
      ],
    },
    isPublished: true,
    order: 8,
  },

  {
    title: "Investigate Suspicious Logs",
    slug: "investigate-suspicious-logs",
    description:
      "Investigate authentication logs and identify suspicious login patterns.",
    category: "log-analysis",
    campaignLevel: 4,
    challengeMode: "simulation",
    passingScore: 70,
    difficulty: "advanced",
    xpReward: 250,
    estimatedTime: 18,
    objectives: [
      "Understand authentication logs",
      "Recognize unusual login patterns",
      "Identify investigation evidence",
    ],
    questions: [],
    simulation: {
      simulationType: "log-investigation",
      introduction:
        "The security team has detected unusual authentication activity. Analyse the provided log entries.",
      environment: {
        logs: [
          {
            time: "09:00:12",
            user: "admin",
            event: "LOGIN_SUCCESS",
            source: "192.168.1.5",
          },
          {
            time: "09:02:14",
            user: "admin",
            event: "LOGIN_FAILED",
            source: "203.0.113.10",
          },
          {
            time: "09:02:18",
            user: "admin",
            event: "LOGIN_FAILED",
            source: "203.0.113.10",
          },
          {
            time: "09:02:23",
            user: "admin",
            event: "LOGIN_SUCCESS",
            source: "203.0.113.10",
          },
        ],
      },
      tasks: [
        {
          taskId: "log-pattern",
          title: "Find suspicious activity",
          instruction: "Which pattern needs investigation?",
          taskType: "single-select",
          options: [
            "Repeated failed logins followed by success",
            "One normal successful login",
            "A routine timestamp",
          ],
          correctAnswer: "Repeated failed logins followed by success",
          points: 40,
          explanation:
            "Repeated failures followed by a success from the same unfamiliar source can indicate credential compromise.",
          visualData: { display: "log-timeline" },
        },
        {
          taskId: "log-source",
          title: "Identify the suspicious source",
          instruction:
            "Which source address generated the suspicious attempts?",
          taskType: "single-select",
          options: [
            "192.168.1.5",
            "203.0.113.10",
            "192.168.1.1",
          ],
          correctAnswer: "203.0.113.10",
          points: 30,
          explanation:
            "The provided simulated logs show the suspicious authentication sequence from this source.",
          visualData: { display: "source-analysis" },
        },
        {
          taskId: "log-response",
          title: "Choose the next step",
          instruction: "What should the security analyst do?",
          taskType: "single-select",
          options: [
            "Delete the logs",
            "Preserve evidence and investigate the account",
            "Ignore the activity",
          ],
          correctAnswer: "Preserve evidence and investigate the account",
          points: 30,
          explanation:
            "Preserving evidence helps the security team investigate the incident.",
          visualData: { display: "response-panel" },
        },
      ],
    },
    isPublished: true,
    order: 9,
  },

  {
    title: "Firewall Configuration Lab",
    slug: "firewall-configuration-lab",
    description:
      "Investigate simulated firewall rules and select appropriate network security policies.",
    category: "network-fundamentals",
    campaignLevel: 4,
    challengeMode: "simulation",
    passingScore: 70,
    difficulty: "advanced",
    xpReward: 250,
    estimatedTime: 18,
    objectives: [
      "Understand firewall rules",
      "Identify risky network access",
      "Choose appropriate traffic restrictions",
    ],
    questions: [],
    simulation: {
      simulationType: "firewall-configuration",
      introduction:
        "You are a network security analyst. Review the firewall configuration and identify rules that could expose the organization to unnecessary risk.",
      environment: {
        firewall: "Corporate Perimeter Firewall",
        rules: [
          {
            id: "FW-01",
            source: "Any",
            destination: "Internal Network",
            port: "22",
            protocol: "TCP",
            action: "ALLOW",
            status: "risky",
          },
          {
            id: "FW-02",
            source: "Any",
            destination: "Public Web Server",
            port: "443",
            protocol: "TCP",
            action: "ALLOW",
            status: "expected",
          },
          {
            id: "FW-03",
            source: "Internal Network",
            destination: "Any",
            port: "53",
            protocol: "UDP",
            action: "ALLOW",
            status: "expected",
          },
        ],
      },
      tasks: [
        {
          taskId: "identify-risky-rule",
          title: "Identify the risky rule",
          instruction:
            "Which firewall rule should be reviewed first because it allows SSH access from any source?",
          taskType: "single-select",
          options: ["FW-01", "FW-02", "FW-03"],
          correctAnswer: "FW-01",
          points: 40,
          explanation:
            "Allowing SSH access from any source can expose administrative access. Restrict it to trusted management addresses.",
          visualData: { display: "firewall-rules" },
        },
        {
          taskId: "select-secure-policy",
          title: "Choose a secure policy",
          instruction:
            "What is the recommended approach for administrative SSH access?",
          taskType: "single-select",
          options: [
            "Allow SSH from every IP address",
            "Restrict SSH to trusted management IP addresses",
            "Disable all network monitoring",
          ],
          correctAnswer:
            "Restrict SSH to trusted management IP addresses",
          points: 30,
          explanation:
            "Restricting administrative access to trusted sources follows the principle of least privilege.",
          visualData: { display: "firewall-policy" },
        },
        {
          taskId: "final-firewall-review",
          title: "Complete the firewall review",
          instruction:
            "What should be done after changing firewall rules?",
          taskType: "single-select",
          options: [
            "Ignore the configuration",
            "Test the rules and review network logs",
            "Remove all security policies",
          ],
          correctAnswer: "Test the rules and review network logs",
          points: 30,
          explanation:
            "Testing and monitoring help confirm that firewall changes work as intended without disrupting legitimate services.",
          visualData: { display: "firewall-review" },
        },
      ],
    },
    isPublished: true,
    order: 14,
  },

  // =====================================================
  // LEVEL 5 — ELITE INCIDENT RESPONDER
  // =====================================================

  {
    title: "First Response to a Security Incident",
    slug: "first-response-security-incident",
    description:
      "Handle a simulated security incident from initial detection to containment and recovery.",
    category: "incident-response",
    campaignLevel: 5,
    challengeMode: "simulation",
    passingScore: 80,
    difficulty: "advanced",
    xpReward: 300,
    estimatedTime: 25,
    objectives: [
      "Identify a potential security incident",
      "Preserve evidence",
      "Select appropriate containment actions",
      "Plan recovery and reporting",
    ],
    questions: [],
    simulation: {
      simulationType: "incident-response",
      introduction:
        "A company workstation is showing suspicious activity. You are the incident responder responsible for coordinating the initial response.",
      environment: {
        incident: "Suspicious activity on workstation WS-104",
        severity: "High",
        alerts: [
          "Unusual outbound network connection",
          "Unexpected account activity",
          "Suspicious executable detected",
        ],
        affectedSystem: "WS-104",
      },
      tasks: [
        {
          taskId: "incident-identification",
          title: "Identify the incident",
          instruction: "How should this event be classified?",
          taskType: "single-select",
          options: [
            "Potential security incident",
            "Routine maintenance",
            "Normal user activity",
          ],
          correctAnswer: "Potential security incident",
          points: 25,
          explanation:
            "Multiple unusual indicators warrant investigation as a potential security incident.",
          visualData: { display: "incident-alerts" },
        },
        {
          taskId: "incident-containment",
          title: "Contain the affected system",
          instruction: "Which action is an appropriate containment step?",
          taskType: "single-select",
          options: [
            "Isolate the affected workstation following incident policy",
            "Delete all evidence immediately",
            "Ignore the alerts",
          ],
          correctAnswer:
            "Isolate the affected workstation following incident policy",
          points: 25,
          explanation:
            "Isolation can limit further spread while the response team investigates.",
          visualData: { display: "network-isolation" },
        },
        {
          taskId: "incident-evidence",
          title: "Preserve evidence",
          instruction: "What should the responder preserve?",
          taskType: "single-select",
          options: [
            "Relevant logs and forensic evidence",
            "Only desktop wallpaper",
            "No records",
          ],
          correctAnswer: "Relevant logs and forensic evidence",
          points: 25,
          explanation:
            "Evidence preservation supports investigation and incident documentation.",
          visualData: { display: "evidence-board" },
        },
        {
          taskId: "incident-recovery",
          title: "Plan recovery",
          instruction: "When should recovery begin?",
          taskType: "single-select",
          options: [
            "After containment, investigation and validation",
            "Before understanding the incident",
            "Immediately delete affected records",
          ],
          correctAnswer:
            "After containment, investigation and validation",
          points: 25,
          explanation:
            "Recovery should follow containment and investigation, with systems validated before returning to normal operation.",
          visualData: { display: "recovery-timeline" },
        },
      ],
    },
    isPublished: true,
    order: 10,
  },

  {
    title: "Web Application Security Investigation",
    slug: "web-application-security-investigation",
    description:
      "Investigate simulated web application vulnerabilities and choose appropriate defensive controls.",
    category: "web-vulnerabilities",
    campaignLevel: 5,
    challengeMode: "simulation",
    passingScore: 80,
    difficulty: "advanced",
    xpReward: 300,
    estimatedTime: 20,
    objectives: [
      "Understand SQL injection risks",
      "Recognize cross-site scripting",
      "Choose secure development practices",
    ],
    questions: [],
    simulation: {
      simulationType: "web-security",
      introduction:
        "You are reviewing a fictional web application's security findings. Identify the weaknesses and recommend defensive controls.",
      environment: {
        findings: [
          {
            id: "SQL-01",
            title: "Unsafe database query construction",
            severity: "High",
            description:
              "User input is concatenated into a database query.",
          },
          {
            id: "XSS-01",
            title: "Untrusted output rendering",
            severity: "High",
            description:
              "Untrusted user content is rendered without safe output handling.",
          },
        ],
      },
      tasks: [
        {
          taskId: "sql-injection",
          title: "Resolve SQL injection risk",
          instruction:
            "Which practice best reduces SQL injection risk?",
          taskType: "single-select",
          options: [
            "Parameterized queries",
            "Raw string concatenation",
            "Disabling database permissions",
          ],
          correctAnswer: "Parameterized queries",
          points: 40,
          explanation:
            "Parameterized queries separate SQL instructions from user-supplied values.",
          visualData: { display: "sql-finding" },
        },
        {
          taskId: "xss-protection",
          title: "Resolve XSS risk",
          instruction:
            "Which practice helps prevent cross-site scripting?",
          taskType: "single-select",
          options: [
            "Safe output encoding and appropriate sanitization",
            "Rendering all input as trusted HTML",
            "Disabling authentication",
          ],
          correctAnswer:
            "Safe output encoding and appropriate sanitization",
          points: 30,
          explanation:
            "Context-aware output encoding and safe handling of untrusted content reduce XSS risks.",
          visualData: { display: "xss-finding" },
        },
        {
          taskId: "security-review",
          title: "Complete the security review",
          instruction: "What should happen before deployment?",
          taskType: "single-select",
          options: [
            "Security testing and code review",
            "Ignore unresolved findings",
            "Expose database credentials",
          ],
          correctAnswer: "Security testing and code review",
          points: 30,
          explanation:
            "Security testing and code review help identify weaknesses before deployment.",
          visualData: { display: "review-panel" },
        },
      ],
    },
    isPublished: true,
    order: 11,
  },

  {
    title: "SQL Injection Investigation",
    slug: "sql-injection-investigation",
    description:
      "Investigate a simulated web application finding and identify secure database query practices.",
    category: "web-vulnerabilities",
    campaignLevel: 5,
    challengeMode: "simulation",
    passingScore: 80,
    difficulty: "advanced",
    xpReward: 300,
    estimatedTime: 20,
    objectives: [
      "Understand SQL injection vulnerabilities",
      "Recognize unsafe query construction",
      "Select secure database practices",
      "Recommend appropriate security testing",
    ],
    questions: [],
    simulation: {
      simulationType: "web-security",
      introduction:
        "A security audit has identified suspicious database query construction in a fictional web application. Investigate the findings and recommend appropriate defensive measures.",
      environment: {
        application: "SecureShop Training Portal",
        endpoint: "/api/products",
        findings: [
          {
            id: "SQL-02",
            title: "Unsafe query construction",
            severity: "High",
            description:
              "The application builds database queries by directly concatenating user-provided input.",
          },
          {
            id: "SQL-03",
            title: "Insufficient database permissions",
            severity: "Medium",
            description:
              "The application database account has more permissions than required.",
          },
        ],
      },
      tasks: [
        {
          taskId: "identify-sql-risk",
          title: "Identify the vulnerability",
          instruction:
            "What security vulnerability can result from directly concatenating user input into SQL queries?",
          taskType: "single-select",
          options: [
            "SQL Injection",
            "Cross-Site Request Forgery",
            "Denial of Service",
          ],
          correctAnswer: "SQL Injection",
          points: 30,
          explanation:
            "Unsafe query construction can allow user input to interfere with the intended SQL query.",
          visualData: { display: "sql-finding" },
        },
        {
          taskId: "choose-secure-query",
          title: "Choose a secure database practice",
          instruction:
            "Which technique should developers use to reduce SQL injection risk?",
          taskType: "single-select",
          options: [
            "Parameterized queries",
            "Direct string concatenation",
            "Accepting all user input without validation",
          ],
          correctAnswer: "Parameterized queries",
          points: 40,
          explanation:
            "Parameterized queries separate SQL instructions from user-supplied values.",
          visualData: { display: "query-security" },
        },
        {
          taskId: "database-permissions",
          title: "Review database permissions",
          instruction:
            "What is the safest approach to application database permissions?",
          taskType: "single-select",
          options: [
            "Give the application administrator access to everything",
            "Apply the principle of least privilege",
            "Share database credentials publicly",
          ],
          correctAnswer: "Apply the principle of least privilege",
          points: 30,
          explanation:
            "The application should receive only the database permissions required for its operations.",
          visualData: { display: "database-permissions" },
        },
      ],
    },
    isPublished: true,
    order: 15,
  },
];

// =====================================================
// SEED FUNCTION
// =====================================================

const seedMissions = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error(
        "MONGODB_URI is missing from environment variables."
      );
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected for campaign seeding.");

    for (const missionData of missions) {
      await Mission.findOneAndUpdate(
        { slug: missionData.slug },
        { $set: missionData },
        {
          upsert: true,
          returnDocument: "after",
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );

      console.log(
        `Seeded Level ${missionData.campaignLevel}: ${missionData.title}`
      );
    }

    console.log(
      `Campaign seeding complete. ${missions.length} missions processed.`
    );
  } catch (error) {
    console.error("Campaign seeding failed:", error);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
};

seedMissions();
