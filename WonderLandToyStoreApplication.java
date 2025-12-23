package com.wonderland.toystorebackend;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@EnableAsync
@SpringBootApplication

public class WonderLandToyStoreApplication {
    public static void main(String[] args) {
        SpringApplication.run(WonderLandToyStoreApplication.class, args);

    }
}
