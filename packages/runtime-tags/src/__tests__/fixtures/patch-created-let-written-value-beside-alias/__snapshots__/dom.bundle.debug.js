// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__Y = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.Y), "__tests__/template.marko_2_Y#1:6/setup");
const $if_content2__setup = ($scope) => {
	$if_content2__Y._($scope);
	$if_content2__Z._($scope);
};
const $if_content2__Z = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.Z), "__tests__/template.marko_2_Z#1:7/setup");
const $if_content__Y = /*@__PURE__*/ _const("Y", $if_content2__Y);
const $if_content__other__OR__x = /*@__PURE__*/ _or(5, ($scope) => $if_content__Y($scope, $scope.x + $scope.other));
const $if_content__Z = /*@__PURE__*/ _const("Z", $if_content2__Z);
const $if_content__x__OR__n = /*@__PURE__*/ _or(8, ($scope) => $if_content__Z($scope, $scope.x + $scope.flip));
const $if_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	$if_content__other__OR__x($scope);
	$if_content__x__OR__n($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_flip#2/fill", "flip/2", ($scope) => {
	$if_content__x($scope, $scope.flip ? "X" : "x");
	$if_content__x__OR__n($scope);
});
const $if_content__input_start = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__flip($scope, $scope._.input_start), "__tests__/template.marko_1_input_start#0:4/setup");
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__flip($scope, false);
	$if_content__other($scope, "P");
}));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$if_content__input_o._($scope);
	$if_content__on._($scope);
	$if_content__setup__script($scope);
};
const $if_content__other = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_other#3/fill", "other/3", $if_content__other__OR__x);
const $if_content__input_o = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__other($scope, $scope._.input_o), "__tests__/template.marko_1_input_o#0:5/setup");
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b><i> </i>", "D lD ", $if_content2__setup);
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
	$input_o($scope, input.o);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
