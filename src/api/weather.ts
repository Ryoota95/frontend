export async function fetchweather(city: string): Promise<{city: string; temperature: number}> {
  return new Promise((resolve) => {
    
    setTimeout(() => {
      resolve({
        city,
        temperature: Math.floor(Math.random() * 30) + 1,
      });
    }, 1000);
  });
}

function weather(city: any) {
    return ({
        city,
        temperature: Math.floor(Math.random() * 30) + 1,
    })
}