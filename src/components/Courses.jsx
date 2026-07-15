import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function Courses({
    img, 
    title,
    desc
}) {
   
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
       component="img"
        height="180"
        image={img}
        alt={title}
      />
      <CardContent>
        
        <Typography variant="h3" sx={{ color: 'text.secondary' }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {desc}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="outlined">Download Brochure</Button>
        <Button size="small" variant="contained">Learn More</Button>
      </CardActions>
    </Card>
  );
}
