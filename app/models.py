from dataclasses import dataclass, field


@dataclass
class Project:
    slug: str
    title: str
    tagline: str
    description: str
    tags: list
    link: str = ""
    featured: bool = False


@dataclass
class ExperienceEntry:
    kind: str  # "work" or "education"
    role: str
    place: str
    period: str
    details: list = field(default_factory=list)


@dataclass
class Skill:
    name: str
    category: str


@dataclass
class Certification:
    title: str
    issuer: str
