package com.deepfake.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.deepfake.backend.model.Deepfake;

public interface DeepfakeRepository extends JpaRepository<Deepfake, Long> {

    List<Deepfake> findByUserId(Long userId);
}
