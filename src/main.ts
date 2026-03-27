import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

async function bootstrap(){
  try {
    const app = await NestFactory.create(AppModule);
    app.setGlobalPrefix("api");
    const PORT = process.env.PORT || 3000;
    await app.listen(PORT,()=>console.log(`Server is running on ${PORT}-port`));
  }catch(error) {
    console.log(`Server failed is start: ${error.message}`);
    process.exit(1);
  }
}

bootstrap();