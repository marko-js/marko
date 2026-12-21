// template.marko
const $template = "<div></div>";
const $walks = " b";
const $setup = ($_) => {};
const $input_page__OR__input_n__$global_user_name__script = _fill_global_resume(/*@__PURE__*/ _global_path("__tests__/template.marko/effect/input_page+input_n#1"), /*@__PURE__*/ _global_or(6, _script_patch(_filled_id("__tests__/template.marko/effect/input_page+input_n#1 input_page input_n"), ($scope) => _debug_el_read($scope["#div/0"]).textContent = _debug_global_read($scope.$global, "user").name + ":" + $scope.input_page + $scope.input_n)), "user", "name", 0);
const $input_page__OR__input_n__$global_user_name = $input_page__OR__input_n__$global_user_name__script;
const $input_page__OR__input_n__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_page+input_n#0 input_page input_n"), ($scope) => _debug_el_read($scope["#div/0"]).title = $scope.input_page + $scope.input_n);
const $input_page__OR__input_n = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_page+input_n#2", 5, ($scope) => {
	$input_page__OR__input_n__$global_user_name($scope);
	$input_page__OR__input_n__script($scope);
});
const $input_page = /*@__PURE__*/ _const("input_page", $input_page__OR__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_page__OR__input_n);
const $input = ($scope, input) => {
	$input_page($scope, input.page);
	$input_n($scope, input.n);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
