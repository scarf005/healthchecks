$(function () {
    $("input[type=radio][name=theme], select[name=date_format]").change(function() {
        this.form.submit();
    });
});
