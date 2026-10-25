package in.mohammaddanish.moneymanager.dto;

import lombok.Data;

@Data
public class FilterDTO {

    private String type;
    private String startDate;
    private String endDate;
    private String keyword;
    private String sortField;
    private String sortOrder;

}
