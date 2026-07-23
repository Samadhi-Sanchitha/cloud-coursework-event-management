package com.cloud.event.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Entity
@Table(name = "events")
@Data
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String venue;

    private String eventDateTime;

    private BigDecimal ticketPrice;

    private Integer capacity;

    private Integer seatsAvailable;

    @Column(length = 2000)
    private String description;
}
