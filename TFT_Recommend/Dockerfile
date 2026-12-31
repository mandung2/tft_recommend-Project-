# [1] 자바 21 개발도구가 든 박스에서 jar를 만든다
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY . .
RUN chmod +x gradlew && ./gradlew bootJar --no-daemon

# [2] 실행용 가벼운 박스에 jar만 옮긴다
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/build/libs/TFT_Recommend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8100
ENTRYPOINT ["java", "-jar", "app.jar", "--spring.profiles.active=prod"]