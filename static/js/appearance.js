$(function () {
    $("input[type=radio][name=theme], select[name=date_format], select[name=language]").change(function() {
        this.form.submit();
    });
});
