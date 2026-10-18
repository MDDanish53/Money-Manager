package in.mohammaddanish.moneymanager.service;

import in.mohammaddanish.moneymanager.dto.ExpenseDTO;
import in.mohammaddanish.moneymanager.entity.ProfileEntity;
import in.mohammaddanish.moneymanager.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final ProfileRepository profileRepository;
    private final EmailService emailService;
    private final ExpenseService expenseService;

    @Value("${money.manager.frontend.url}")
    private String frontendUrl;

    @Scheduled(cron = "0 0 22 * * *", zone = "IST")
    public void sendDailyIncomeExpenseReminder() {
        log.info("Job started: sendDailyIncomeExpenseReminder()");

        List<ProfileEntity> profiles = profileRepository.findAll();

        for (ProfileEntity profile : profiles) {
            String body =
                    "<div style='width:100%;padding:20px 0;"
                            + "font-family:Arial,sans-serif;color:#334155;'>"

                            + "<div style='width:100%;background:#FFFFFF;"
                            + "border:1px solid #E2E8E2;box-sizing:border-box;'>"

                            + "<div style='background:#4CAF50;color:#FFFFFF;"
                            + "padding:18px 22px;'>"
                            + "<h2 style='margin:0;'>Money Manager</h2>"
                            + "</div>"

                            + "<div style='padding:22px;'>"
                            + "<p>Hi " + profile.getFullName() + ",</p>"

                            + "<p style='line-height:1.6;color:#64748B;'>"
                            + "Don't forget to add your income and expenses for today "
                            + "to keep your finances up to date.</p>"

                            + "<p style='margin:24px 0;'>"
                            + "<a href='" + frontendUrl + "' "
                            + "style='background:#4CAF50;color:#FFFFFF;"
                            + "padding:11px 18px;text-decoration:none;"
                            + "border-radius:5px;font-weight:bold;'>"
                            + "Go to Money Manager</a></p>"

                            + "<p style='color:#64748B;line-height:1.6;'>"
                            + "Best regards,<br/>"
                            + "<strong style='color:#2E7D32;'>Money Manager Team</strong>"
                            + "</p>"

                            + "</div></div></div>";

            emailService.sendEmail(
                    profile.getEmail(),
                    "Daily Reminder: Add Your Income and Expenses",
                    body
            );
        }

        log.info("Job completed: sendDailyIncomeExpenseReminder()");
    }

    @Scheduled(cron = "0 0 23 * * *", zone = "IST")
    public void sendDailyExpenseSummary() {
        log.info("Job started: sendDailyExpenseSummary()");

        List<ProfileEntity> profiles = profileRepository.findAll();

        for (ProfileEntity profile : profiles) {
            List<ExpenseDTO> todaysExpenses =
                    expenseService.getExpensesForUserOnDate(
                            profile.getId(), LocalDate.now());

            if (!todaysExpenses.isEmpty()) {

                StringBuilder table = new StringBuilder();

                table.append("<table style='width:100%;border-collapse:collapse;")
                        .append("font-family:Arial,Helvetica,sans-serif;font-size:14px;")
                        .append("border:1px solid #E2E8E2;'>");

                table.append("<tr style='background-color:#4CAF50;color:#ffffff;'>")
                        .append("<th style='padding:12px 10px;text-align:center;'>S.No</th>")
                        .append("<th style='padding:12px 10px;text-align:left;'>Name</th>")
                        .append("<th style='padding:12px 10px;text-align:right;'>Amount</th>")
                        .append("<th style='padding:12px 10px;text-align:left;'>Category</th>")
                        .append("</tr>");

                int i = 1;
                BigDecimal totalExpense = BigDecimal.ZERO;

                for (ExpenseDTO expense : todaysExpenses) {

                    totalExpense = totalExpense.add(expense.getAmount());

                    String rowColor = (i % 2 == 0)
                            ? "#F1F8F1"
                            : "#FFFFFF";

                    table.append("<tr style='background-color:")
                            .append(rowColor)
                            .append(";'>");

                    table.append("<td style='padding:11px 10px;text-align:center;")
                            .append("border-bottom:1px solid #E2E8E2;color:#64748B;'>")
                            .append(i++)
                            .append("</td>");

                    table.append("<td style='padding:11px 10px;")
                            .append("border-bottom:1px solid #E2E8E2;color:#334155;'>")
                            .append(expense.getName())
                            .append("</td>");

                    table.append("<td style='padding:11px 10px;text-align:right;")
                            .append("border-bottom:1px solid #E2E8E2;color:#2E7D32;")
                            .append("font-weight:bold;white-space:nowrap;'>₹")
                            .append(expense.getAmount())
                            .append("</td>");

                    table.append("<td style='padding:11px 10px;")
                            .append("border-bottom:1px solid #E2E8E2;color:#475569;'>")
                            .append(expense.getCategoryId() != null
                                    ? expense.getCategoryName()
                                    : "N/A")
                            .append("</td>");

                    table.append("</tr>");
                }

                table.append("</table>");

                String formattedTotal = totalExpense
                        .setScale(2, RoundingMode.HALF_UP)
                        .toPlainString();

                String body =
                        "<div style='width:100%;margin:0;padding:12px 0;"
                                + "background-color:#F4F8F4;"
                                + "font-family:Arial,Helvetica,sans-serif;color:#334155;"
                                + "box-sizing:border-box;'>"

                                // Main container
                                + "<div style='width:100%;margin:0;background-color:#FFFFFF;"
                                + "border:1px solid #E2E8E2;"
                                + "box-sizing:border-box;'>"

                                // Header
                                + "<div style='background-color:#4CAF50;"
                                + "padding:22px 24px;color:#FFFFFF;'>"
                                + "<h2 style='margin:0;font-size:24px;'>Money Manager</h2>"
                                + "<p style='margin:6px 0 0;font-size:13px;'>"
                                + "DAILY EXPENSE SUMMARY</p>"
                                + "</div>"

                                // Email content
                                + "<div style='padding:24px;'>"

                                + "<h3 style='margin:0 0 12px;color:#24352A;font-size:20px;'>"
                                + "Hi " + profile.getFullName() + ",</h3>"

                                + "<p style='margin:0 0 22px;line-height:1.6;color:#64748B;'>"
                                + "Here's a summary of your expenses for today."
                                + "</p>"

                                // Total expense card
                                + "<div style='background-color:#F1F8F1;"
                                + "border:1px solid #DCE8DC;"
                                + "padding:18px;margin-bottom:24px;'>"

                                + "<p style='margin:0 0 8px;color:#64748B;font-size:14px;'>"
                                + "Total expenses today</p>"

                                + "<p style='margin:0;color:#2E7D32;font-size:30px;"
                                + "font-weight:bold;font-variant-numeric:tabular-nums;'>"
                                + "₹" + formattedTotal
                                + "</p>"
                                + "</div>"

                                // Expense table
                                + "<h3 style='margin:0 0 12px;color:#24352A;font-size:17px;'>"
                                + "Expense Details</h3>"

                                + table.toString()

                                // Footer
                                + "<p style='margin:24px 0 8px;line-height:1.6;color:#475569;'>"
                                + "Keep tracking your expenses to stay on top of your finances."
                                + "</p>"

                                + "<p style='margin:24px 0 0;color:#64748B;line-height:1.7;'>"
                                + "Best regards,<br/>"
                                + "<strong style='color:#2E7D32;'>"
                                + "Money Manager Team</strong>"
                                + "</p>"

                                + "</div>"
                                + "</div>"
                                + "</div>";

                emailService.sendEmail(
                        profile.getEmail(),
                        "Your Daily Expense Summary",
                        body
                );
            }
        }

        log.info("Job completed: sendDailyExpenseSummary()");
    }
}
