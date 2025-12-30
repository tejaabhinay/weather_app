import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function InfoBox({weatherInfo}){
    const COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const SUN_URL="https://plus.unsplash.com/premium_photo-1667076649924-d784d205cbba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3VubnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAIN_URL="https://plus.unsplash.com/premium_photo-1674684222755-98a35d94cdfa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHJhaW55JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    return(
        <div className="InfoBox">
            <h2>Weather Info</h2>
                <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={weatherInfo.humidity>80? RAIN_URL:weatherInfo.temp>60?SUN_URL:COLD_URL}
                    title="green iguana"
                />
                <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {weatherInfo.city}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                    <p>Temperature:{weatherInfo.temp}&deg;</p>
                    <p>Humidity:{weatherInfo.humidity}</p>
                    <p>Minimum Temperature:{weatherInfo.tempMin}</p>
                    <p>Maximum Temperature:{weatherInfo.tempMax}</p>
                    <p>FeelsLike:{weatherInfo.feelsLike}</p>
                </Typography>
                </CardContent>
            </Card>
        </div>
    )
}