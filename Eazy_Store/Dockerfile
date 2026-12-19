
# Stage 1: Build application
FROM maven:3.9.9-eclipse-temurin-21 AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

RUN mvn -B clean package -DskipTests


# Stage 2: Production runtime
FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=build /app/target/Eazy_Store-*.jar app.jar

USER 10001:10001

EXPOSE 10000

ENTRYPOINT ["java", "-jar", "app.jar", "--spring.profiles.active=prod"]
