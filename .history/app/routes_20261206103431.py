from flask import Blueprint, flash, redirect, render_template, url_for, abort

from app.forms import ContactForm

main = Blueprint("main", __name__)

PROFILE = {
    "name": "Sunil Makwana",
    "title": "Python Developer | Backend Developer | Full Stack Developer",
    "location": "Gondal, Rajkot, Gujarat",
    "phone": "+91 9081682648",
    "email": "sunilmak2003@gmail.com",
    "linkedin": "https://www.linkedin.com/in/sunil-makwana-143a01268/",
    "github": "https://github.com/Sunil-Mak",
    "summary": (
        "Motivated Information Technology graduate with an 8.43 CGPA (79.30%, First Class "
        "with Distinction). Skilled in Python, Flask, HTML, CSS, JavaScript, SQL and Git. "
        "Passionate about secure web applications, backend development and continuous learning."
    ),
    "resume_file": "files/Sunil_Makwana_Resume.pdf",
    "languages": ["English", "Hindi", "Gujarati"],
}

SKILLS = [
    {"category": "Languages", "tools": ["Python", "JavaScript", "SQL"]},
    {"category": "Frameworks", "tools": ["Flask", "Bootstrap"]},
    {"category": "Web", "tools": ["HTML5", "CSS3"]},
    {"category": "Databases", "tools": ["SQLite", "MySQL"]},
    {"category": "Tools & Platforms", "tools": ["Git", "GitHub", "Linux", "Docker (Basic)"]},
]

PROJECTS = [
    {
        "slug": "vaultx",
        "title": "VaultX",
        "tagline": "AI-powered digital identity vault",
        "description": (
            "An AI-powered digital identity vault with secure authentication, document OCR, "
            "QR-based sharing and end-to-end document management."
        ),
        "features": [
            "Secure user authentication and access control",
            "OCR pipeline to extract data from scanned documents",
            "QR-code based document sharing between users",
            "Centralized, encrypted document management dashboard",
        ],
        "tags": ["Python", "Flask", "OCR", "Security"],
        "model": "vault",
        "featured": True,
    },
    {
        "slug": "digishield",
        "title": "DigiShield",
        "tagline": "Secure digital document locker",
        "description": (
            "A secure Flask-based digital locker for uploading, organizing and sharing "
            "important documents, with OCR text extraction and an admin panel for oversight."
        ),
        "features": [
            "User authentication and secure, structured storage",
            "Document upload, organization and management",
            "OCR text extraction from uploaded documents",
            "Document sharing between registered users",
            "Admin panel for managing users and documents",
        ],
        "tags": ["Python", "Flask", "OCR", "Security"],
        "model": "shield",
        "featured": True,
        "repo": "https://github.com/Sunil-Mak/DigiShield",
    },
    {
        "slug": "criminal-identification-system",
        "title": "Criminal Identification System",
        "tagline": "Secure record management system",
        "description": (
            "A secure record management system for storing, searching and managing "
            "criminal identification records with controlled access."
        ),
        "features": [
            "Structured storage of identification records",
            "Fast, filtered record search",
            "Role-based access to sensitive data",
        ],
        "tags": ["Python", "SQL", "Security"],
        "model": "id_card",
        "featured": True,
    },
    {
        "slug": "t20-cricket-analytics-dashboard",
        "title": "T20 Cricket Analytics Dashboard",
        "tagline": "Data analysis and visualization",
        "description": (
            "A data analysis dashboard that breaks down T20 cricket performance metrics "
            "into clear, interactive visualizations."
        ),
        "features": [
            "Cleaned and structured raw match data",
            "Interactive charts for player and team performance",
            "Insights surfaced through visual comparisons",
        ],
        "tags": ["Python", "Data Analysis", "Visualization"],
        "model": "cricket",
        "featured": True,
    },
    {
        "slug": "resume-builder",
        "title": "Resume Builder",
        "tagline": "Generate professional resumes in the browser",
        "description": (
            "A web application that lets users fill in their details and instantly "
            "generate a clean, professional resume."
        ),
        "features": [
            "Dynamic form-driven resume generation",
            "Clean, print-ready layout",
            "Built with a focus on usability",
        ],
        "tags": ["Flask", "HTML/CSS", "JavaScript"],
        "model": "document",
        "featured": False,
    },
]

TIMELINE = [
    {
        "kind": "work",
        "role": "Freelance / Open to Work",
        "place": "Independent",
        "period": "Jul 2025 - Present",
        "details": [
            "Working independently while exploring new tools and technologies",
        ],
    },
    {
        "kind": "work",
        "role": "Python Developer",
        "place": "Embusoft Pvt. Ltd.",
        "period": "Jan 2025 - Jun 2025 (6 Months)",
        "details": [
            "Worked as a Python Developer on live projects",
            "Strengthened backend development skills using Python and Flask",
        ],
    },
    {
        "kind": "work",
        "role": "Web Development Intern",
        "place": "G-TECH",
        "period": "Oct 2024 - 1 Month",
        "details": [
            "Learned modern web development using Python, HTML, CSS and JavaScript",
            "Built demo applications while exploring frontend and backend concepts",
            "Practiced responsive design and debugging on real project code",
        ],
    },
    {
        "kind": "education",
        "role": "B.Tech, Information Technology",
        "place": "ATMIYA University",
        "period": "CGPA 8.43 / 10 (79.30%) - First Class with Distinction (A+)",
        "details": [],
    },
    {
        "kind": "education",
        "role": "12th Grade, Science",
        "place": "Shree Lal Bahadur Shastri Vidyalaya ",
        "period": "57.67%",
        "details": [],
    },
    {
        "kind": "education",
        "role": "10th Grade",
        "place": "Shree Madhav Vidhyalaya.",
        "period": "73.16%",
        "details": [],
    },
]

CERTIFICATIONS = [
    {"title": "HTML", "issuer": "SoloLearn"},
    {"title": "CSS", "issuer": "SoloLearn"},
    {"title": "C++", "issuer": "SoloLearn"},
]

PUBLICATIONS = [
    {
        "title": "Real-Time Analytics in Python: A Dashboard for Business Insights",
        "authors": "Makwana Sunil R, Kathur Karan N, Niraj Bhagchandani",
        "venue": "International Journal of Scientific Research in Engineering and Management (IJSREM)",
        "detail": "Vol. 09, Issue 04, April 2025",
        "doi": "10.55041/IJSREM44318",
        "doi_url": "https://doi.org/10.55041/IJSREM44318",
        "description": (
            "Co-authored research on building a real-time business intelligence dashboard in "
            "Python, covering data processing, visualization and dashboard deployment."
        ),
        "certificate": "images/ijsrem_certificate.png",
    },
]


@main.route("/")
def index():
    featured_projects = [p for p in PROJECTS if p["featured"]]
    return render_template(
        "index.html",
        profile=PROFILE,
        skills=SKILLS,
        projects=featured_projects,
    )


@main.route("/about")
def about():
    education = [t for t in TIMELINE if t["kind"] == "education"]
    return render_template(
        "about.html",
        profile=PROFILE,
        skills=SKILLS,
        education=education,
        certifications=CERTIFICATIONS,
        publications=PUBLICATIONS,
    )


@main.route("/projects")
def projects():
    return render_template("projects.html", projects=PROJECTS)


@main.route("/projects/<project_slug>")
def project_details(project_slug: str):
    project = next((p for p in PROJECTS if p["slug"] == project_slug), None)
    if project is None:
        abort(404)
    return render_template("project_details.html", project=project)


@main.route("/experience")
def experience():
    return render_template("experience.html", timeline=TIMELINE)


@main.route("/contact", methods=["GET", "POST"])
def contact():
    form = ContactForm()
    if form.validate_on_submit():
        flash("Thanks for your message. I will be in touch soon.", "success")
        return redirect(url_for("main.contact"))
    return render_template("contact.html", form=form, profile=PROFILE)
