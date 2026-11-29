package com.example.Handmade.service;

import com.example.Handmade.dto.AnalyticsDtos.AnalyticsSummaryResponse;
import com.example.Handmade.dto.AnalyticsDtos.CategoryChartResponse;
import com.example.Handmade.dto.AnalyticsDtos.RevenueChartResponse;
import com.example.Handmade.model.Order;
import com.example.Handmade.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final OrderRepository orderRepository;
    private static final BigDecimal FEE_RATE = new BigDecimal("0.10");

    @Transactional(readOnly = true)
    public RevenueChartResponse getRevenueBarChart(LocalDate startDate, LocalDate endDate) {
        LocalDate end = (endDate != null) ? endDate : LocalDate.now();
        LocalDate start = (startDate != null) ? startDate : end.minusDays(14);

        Map<String, BigDecimal> gmvMap = new LinkedHashMap<>();
        DateTimeFormatter dayFormatter = DateTimeFormatter.ofPattern("dd/MM");
        LocalDate current = start;
        while (!current.isAfter(end)) {
            gmvMap.put(current.format(dayFormatter), BigDecimal.ZERO);
            current = current.plusDays(1);
        }

        List<Order> orders = orderRepository.findByCreatedAtBetweenOrderByCreatedAtAsc(
                start.atStartOfDay(), end.atTime(23, 59, 59));

        for (Order o : orders) {
            if (o.getCreatedAt() != null && o.getTotalAmount() != null) {
                String key = o.getCreatedAt().format(dayFormatter);
                if (gmvMap.containsKey(key)) {
                    gmvMap.put(key, gmvMap.get(key).add(o.getTotalAmount()));
                }
            }
        }

        List<String> labels = new ArrayList<>(gmvMap.keySet());
        List<BigDecimal> gmvData = new ArrayList<>();
        List<BigDecimal> feeData = new ArrayList<>();
        BigDecimal totalGmv = BigDecimal.ZERO;

        for (String label : labels) {
            BigDecimal gmv = gmvMap.get(label);
            BigDecimal fee = gmv.multiply(FEE_RATE).setScale(0, RoundingMode.HALF_UP);
            gmvData.add(gmv);
            feeData.add(fee);
            totalGmv = totalGmv.add(gmv);
        }

        BigDecimal totalFee = totalGmv.multiply(FEE_RATE).setScale(0, RoundingMode.HALF_UP);

        return RevenueChartResponse.builder()
                .labels(labels)
                .gmvData(gmvData)
                .platformFeeData(feeData)
                .totalGmv(totalGmv)
                .totalFee(totalFee)
                .startDate(start.toString())
                .endDate(end.toString())
                .build();
    }

    @Transactional(readOnly = true)
    public CategoryChartResponse getCategoryPieChart() {
        List<Object[]> rawList = orderRepository.getRevenueByCategory();
        List<String> labels = new ArrayList<>();
        List<BigDecimal> data = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        if (rawList != null) {
            for (Object[] row : rawList) {
                String catName = row[0] != null ? row[0].toString() : "Khác";
                BigDecimal amount = new BigDecimal(row[1].toString());

                labels.add(catName);
                data.add(amount);
                totalAmount = totalAmount.add(amount);
            }
        }

        List<String> colors = Arrays.asList("#425B9A", "#D4AF37", "#2ECC71", "#E74C3C", "#9B59B6", "#1ABC9C");

        return CategoryChartResponse.builder()
                .labels(labels)
                .data(data)
                .colors(colors)
                .totalAmount(totalAmount)
                .build();
    }

    @Transactional(readOnly = true)
    public AnalyticsSummaryResponse getSummary() {
        List<Order> orders = orderRepository.findAll();
        BigDecimal totalGmv = BigDecimal.ZERO;
        long completed = 0;

        for (Order o : orders) {
            if (o.getStatus() != Order.OrderStatus.CANCELLED && o.getTotalAmount() != null) {
                totalGmv = totalGmv.add(o.getTotalAmount());
            }
            if (o.getStatus() == Order.OrderStatus.COMPLETED || o.getStatus() == Order.OrderStatus.CRAFTING) {
                completed++;
            }
        }

        BigDecimal totalFee = totalGmv.multiply(FEE_RATE).setScale(0, RoundingMode.HALF_UP);
        BigDecimal paidToArtisans = totalGmv.subtract(totalFee);

        return AnalyticsSummaryResponse.builder()
                .totalGmv(totalGmv)
                .totalFee(totalFee)
                .paidToArtisans(paidToArtisans)
                .totalOrders((long) orders.size())
                .completedOrders(completed)
                .build();
    }
}