// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $if = /*@__PURE__*/ _if("#text/2", "<span>shown</span>");
const $input_show__OR__on = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+on#2", 8, ($scope) => $if($scope, $scope.input_show && $scope.on ? 0 : 1));
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#1", /*@__PURE__*/ _fill_let("on/7", $input_show__OR__on));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$on($scope, true);
	$setup__script($scope);
}
const $label = ($scope, label) => _text($scope["#text/1"], label);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__OR__on);
const $input = ($scope, input) => {
	$label($scope, input.label);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
