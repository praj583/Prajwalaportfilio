import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ExternalLink, Github, ArrowRight, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Project } from "../types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ProjectCardProps {
  project: Project;
  index: number;
  onDelete?: (id: string) => void;
  key?: string | number;
}

export function ProjectCard({ project, index, onDelete }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden border-border bg-card hover:shadow-xl transition-all duration-300 relative">
        {onDelete && (
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => onDelete(project.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image || "https://picsum.photos/seed/placeholder/800/600"}
            alt={project.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            {project.github && (
              <Button size="icon" variant="secondary" className="rounded-full" asChild>
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
            )}
            {project.link && (
              <Button size="icon" variant="secondary" className="rounded-full" asChild>
                <a href={project.link} target="_blank" rel="noreferrer">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            )}
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px] uppercase tracking-wider font-bold">
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </CardContent>
        <CardFooter className="px-6 pb-6 pt-0">
          <Button variant="link" className="p-0 h-auto text-primary font-bold text-xs uppercase tracking-widest" asChild>
            <a href={project.link || "#"}>
              View Case Study <ArrowRight className="ml-2 w-3 h-3" />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export function ProjectGrid() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: "",
    description: "",
    image: "",
    tags: [],
    link: "",
    github: "",
  });
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-projects");
    if (saved) {
      try {
        setProjects(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load projects", e);
      }
    }
  }, []);

  const saveProjects = (updated: Project[]) => {
    setProjects(updated);
    localStorage.setItem("portfolio-projects", JSON.stringify(updated));
  };

  const handleAddProject = () => {
    if (!newProject.title || !newProject.description) return;

    const project: Project = {
      id: Date.now().toString(),
      title: newProject.title!,
      description: newProject.description!,
      image: newProject.image || `https://picsum.photos/seed/${Date.now()}/800/600`,
      tags: newProject.tags || [],
      link: newProject.link,
      github: newProject.github,
    };

    saveProjects([...projects, project]);
    setNewProject({ title: "", description: "", image: "", tags: [], link: "", github: "" });
    setTagInput("");
    setIsDialogOpen(false);
  };

  const handleDeleteProject = (id: string) => {
    saveProjects(projects.filter((p) => p.id !== id));
  };

  const addTag = () => {
    if (tagInput && !newProject.tags?.includes(tagInput)) {
      setNewProject({ ...newProject, tags: [...(newProject.tags || []), tagInput] });
      setTagInput("");
    }
  };

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              SELECTED PROJECTS
            </h2>
            <p className="text-muted-foreground text-lg">
              A collection of my recent work. Use the button to add your own projects.
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full">
                <Plus className="mr-2 w-4 h-4" /> Add Project
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Project</DialogTitle>
                <DialogDescription>
                  Fill in the details to showcase your project.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    placeholder="Project Name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    placeholder="Short description..."
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="image">Image URL (Optional)</Label>
                  <Input
                    id="image"
                    value={newProject.image}
                    onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Tags</Label>
                  <div className="flex gap-2">
                    <Input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="React, Node..."
                      onKeyDown={(e) => e.key === "Enter" && addTag()}
                    />
                    <Button type="button" variant="outline" onClick={addTag}>Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {newProject.tags?.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px]">
                        {tag}
                        <button className="ml-1 hover:text-destructive" onClick={() => setNewProject({...newProject, tags: newProject.tags?.filter(t => t !== tag)})}>×</button>
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="link">Live Link</Label>
                    <Input
                      id="link"
                      value={newProject.link}
                      onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="github">GitHub Link</Label>
                    <Input
                      id="github"
                      value={newProject.github}
                      onChange={(e) => setNewProject({ ...newProject, github: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddProject} className="w-full">Save Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
                onDelete={handleDeleteProject}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-3xl">
            <p className="text-muted-foreground italic mb-4">
              No projects uploaded yet.
            </p>
            <Button variant="outline" onClick={() => setIsDialogOpen(true)}>
              Upload Your First Project
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
