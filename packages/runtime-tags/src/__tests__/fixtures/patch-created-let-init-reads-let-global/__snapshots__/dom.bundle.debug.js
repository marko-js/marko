// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__y__script = _script("__tests__/template.marko/effect/y#1", ($scope) => _debug_el_read($scope["#span/0"]).dataset.y = String($scope.y));
const $if_content__y = _let("y/5", $if_content__y__script);
const $if_content__x__$global_n = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_n#3", /*@__PURE__*/ _global_or(4, ($scope) => $if_content__y($scope, $scope.x + _debug_global_read($scope.$global, "n"))), "n");
const $if_content__x = /*@__PURE__*/ _fill("__tests__/template.marko/fill/x#4", /*@__PURE__*/ _fill_let("x/3", ($scope) => {
	_text($scope["#text/2"], $scope.x);
	$if_content__x__$global_n($scope);
}));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__x($scope, +$scope.x + 1);
	_debug_el_read($scope["#span/0"]).title = String($scope.y);
}));
const $if_content__setup = ($scope) => {
	$if_content__x($scope, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<span></span><button> </button>", " b D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
