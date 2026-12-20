export interface ProjectInterface {
    slug: string;
    project_name: string,
    category: string;
    languages: ("ar" | "en")[];
    images: string[];
    demo: string;
    tech: string[];
}

