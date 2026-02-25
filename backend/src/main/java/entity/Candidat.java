package entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@Table(name = "candidates") // Ensure this matches your actual table name
public class Candidat {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sender_email;
    private String sender_name;
    private String subject;
    private java.time.LocalDateTime received_at;
    private String filename;
    private String file_type;
    private String classification;

    @Column(columnDefinition = "LONGTEXT")
    private String extracted_text;

    private int char_count;
    private java.time.LocalDateTime processed_at;

    private String status = "pending"; // You'll need to add this column to your DB if it's missing
}