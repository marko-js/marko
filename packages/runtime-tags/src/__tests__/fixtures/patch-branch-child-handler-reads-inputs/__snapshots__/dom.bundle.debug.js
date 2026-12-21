// tags/pick.marko
const $template$1 = "<button>pick</button>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_onPick__script = _script_patch(_filled_id("__tests__/tags/pick.marko/effect/input_onPick#0 input_onPick"), ($scope) => _on($scope["#button/0"], "click", $scope.input_onPick));
const $input_onPick = /*@__PURE__*/ _const("input_onPick", $input_onPick__script);
const $input$1 = ($scope, input) => $input_onPick($scope, input.onPick);
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = "<output> </output><!><!>";
const $walks = "D l%c";
const $if_content__setup = ($scope) => $input_onPick($scope["#childScope/0"], $onPick($scope));
const $picked = _let("picked/7", ($scope) => _text($scope["#text/0"], $scope.picked));
function $setup($scope) {
	$picked($scope, "-");
}
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $input_a = /*@__PURE__*/ _const("input_a");
const $input_b = /*@__PURE__*/ _const("input_b");
const $onPick = ($scope) => function() {
	$picked($scope._, $scope._.input_a + $scope._.input_b);
};
_resumed["__tests__/template.marko/fn/$onPick#0"] = $onPick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
