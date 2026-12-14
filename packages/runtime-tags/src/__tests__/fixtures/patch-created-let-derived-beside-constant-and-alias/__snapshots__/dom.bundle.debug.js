// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__shown = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.shown), "__tests__/template.marko_2_shown#1:6/setup");
const $if_content2__setup = ($scope) => {
	$if_content2__shown._($scope);
	$if_content2__Y._($scope);
};
const $if_content2__Y = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.Y), "__tests__/template.marko_2_Y#1:7/setup");
const $if_content__shown = /*@__PURE__*/ _const("shown", $if_content2__shown);
const $if_content__label__OR__mark = /*@__PURE__*/ _or(5, ($scope) => $if_content__shown($scope, $scope.label + $scope.mark), "__tests__/template.marko_1_label#3_mark#4/setup");
const $if_content__Y = /*@__PURE__*/ _const("Y", $if_content2__Y);
const $if_content__label__OR__n = /*@__PURE__*/ _or(8, ($scope) => $if_content__Y($scope, $scope.label + $scope.flip));
const $if_content__label = /*@__PURE__*/ _const("label", ($scope) => {
	$if_content__label__OR__mark($scope);
	$if_content__label__OR__n($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_flip#2/fill", "flip/2", ($scope) => {
	$if_content__label($scope, $scope.flip ? "two" : "one");
	$if_content__label__OR__n($scope);
});
const $if_content__input_start = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__flip($scope, $scope._.input_start), "__tests__/template.marko_1_input_start#0:4/setup");
const $if_content__mark = /*@__PURE__*/ _const("mark", $if_content__label__OR__mark);
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__flip($scope, false);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$if_content__on._($scope);
	$if_content__mark($scope, "!");
	$if_content__setup__script($scope);
};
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
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
