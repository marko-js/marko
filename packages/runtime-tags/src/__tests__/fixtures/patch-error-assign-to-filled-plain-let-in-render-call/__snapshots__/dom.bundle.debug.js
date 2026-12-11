// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__mode__OR__bump = /*@__PURE__*/ _or(3, ($scope) => _text($scope["#text/0"], $scope._.mode === "a" && $scope.bump()));
const $if_content__mode = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__mode__OR__bump, "__tests__/template.marko_1_mode#0:4/setup");
const $if_content__bump = /*@__PURE__*/ _const("bump", $if_content__mode__OR__bump);
const $if_content__count = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_count#1/fill", "count/1", ($scope) => $if_content__bump($scope, $bump($scope)));
const $if_content__setup = ($scope) => {
	$if_content__mode._($scope);
	$if_content__count($scope, 0);
};
const $mode = _fill_let_resume("__tests__/template.marko_0_mode#4/fill", "mode/4", $if_content__mode);
function $setup($scope) {
	$mode($scope, "a");
}
const $if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $bump = ($scope) => () => {
	$if_content__count($scope, 1);
	return $scope.count;
};
_resumed["__tests__/template.marko_1/bump"] = $bump;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
