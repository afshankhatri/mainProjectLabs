import { useParams, useNavigate } from 'react-router-dom';
import { memo } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Star } from 'lucide-react';
import { ImageWithFallback } from '../ux/ImageWithFallback';
import projects from '../../data/projects';

export const ProjectDetailPage = memo(function ProjectDetailPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const id = Number(projectId || 0);
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Project not found</h2>
          <Button onClick={() => navigate('/portfolio')}>Back to Portfolio</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="max-w-4xl mx-auto p-6">
        <div className="rounded-lg overflow-hidden shadow-lg mb-6">
          <ImageWithFallback src={project.image} alt={project.title} className="w-full h-96 object-cover" />
        </div>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="text-xs">Project</Badge>
            <div className="flex items-center">
              <Star size={14} className="text-yellow-400 mr-1" />
              <span className="text-sm">5.0</span>
            </div>
          </div>
          <h1 className="font-display text-3xl mb-2">{project.title}</h1>
          <p className="text-muted-foreground mb-4">{project.description}</p>
          <div className="flex gap-2">
            <Button onClick={() => navigate('/portfolio')} variant="outline">Back</Button>
            <Button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Top</Button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProjectDetailPage;
