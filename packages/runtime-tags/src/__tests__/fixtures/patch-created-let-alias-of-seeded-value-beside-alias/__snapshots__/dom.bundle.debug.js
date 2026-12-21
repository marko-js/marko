// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__r = /*@__PURE__*/ _register("__tests__/template.marko/setup/r#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.r)));
const $if_content2__setup = ($scope) => {
	$if_content2__r._($scope);
	$if_content2__Y._($scope);
};
const $if_content2__Y = /*@__PURE__*/ _register("__tests__/template.marko/setup/Y#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.Y)));
const $if_content__Y = /*@__PURE__*/ _const("Y", $if_content2__Y);
const $if_content__a2__OR__n = /*@__PURE__*/ _or(5, ($scope) => $if_content__Y($scope, $scope.r + $scope.flip));
const $if_content__r = /*@__PURE__*/ _const("r", ($scope) => {
	$if_content__a2__OR__n($scope);
	$if_content2__r($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#2", /*@__PURE__*/ _fill_let("flip/2", ($scope) => {
	$if_content__r($scope, $scope.flip ? "X" : "x");
	$if_content__a2__OR__n($scope);
}));
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__flip($scope, $scope._.input_start)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__flip($scope, false);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$if_content__on._($scope);
	$if_content__setup__script($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<i> </i><b> </b>", "D lD ", $if_content2__setup);
const $if_content__on = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.on ? 0 : 1));
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><button>flip</button>", "b%b ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
