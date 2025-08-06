import "./App.css";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./components/ui/carousel";
import imgOne from "../public/DJI-2021-Hintersteinersee-0236b.webp";
import imgTwo from "../public/hintersteiner-see-scheffau-cmathaeus-gartner.jpg";
import imgThree from "../public/Hintersteinersee-Scheffau-WilderKaiser-HotelFeichter-p01wv9tuwwp42c1an2p2nyih09ple0j0g1yb43nh54.jpg";
import imgFour from "../public/images.jpeg";
import Login from "./pages/Login";

function App() {
  const images = [imgOne, imgTwo, imgThree, imgFour];
  // console.log(images);

  return (
    <div className="w-full">
      <div className="w-8/12 mx-auto text-center py-5">
        <Button>Click me</Button>
      </div>
      <div className="w-[400px] px-20">
        <Carousel className="w-full">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="py-2">
                    <CardContent className="flex aspect-square items-center justify-center px-2">
                      <img
                        src={image}
                        alt={`Image ${index + 1}`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <div>
        <Login />
      </div>
    </div>
  );
}

export default App;
