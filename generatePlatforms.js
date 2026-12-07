import BreakingPlatform from "./breakingPlatform";
import MovingPlatform from "./movingPlatform";
import StaticPlatform from "./staticPlatform";

export function generatePlatform(y) {
    const x = random(0, 330);
    const platformType = floor(random(3));

    if (platformType === 0) {
        return new StaticPlatform(x, y, 70, 15);
    } else if (platformType === 1) {
        return new MovingPlatform(x, y, 70, 15);
    } else if (platformType === 2) {
        return new BreakingPlatform(x, y, 70, 15);
    } 
} 

export default function generatePlatforms (){ 
    const platforms = [];

    for (let i=0; i <10; i++) { 
        let x = random (0, 330);
        let y = 500 - i * 70;
    let platformType = floor(random(3));

    if (platformType === 0) {
        platforms.push(new StaticPlatform(x, y, 70, 15)); 
    } else if 
     (platformType === 1) { 
        platforms.push(new MovingPlatform(x,y, 70, 15));
        
     } else if (platformType === 2) {
        platforms.push(new BreakingPlatform(x, y, 70, 15));
    }
}
    return platforms;
}
