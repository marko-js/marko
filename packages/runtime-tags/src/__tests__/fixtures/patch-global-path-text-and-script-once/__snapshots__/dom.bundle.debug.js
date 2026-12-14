// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__input_label__$global_user = /*@__PURE__*/ _fill_global("__tests__/template.marko_1_input_label#0:4_$global_user#0:8", ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "user").name + $scope._.input_label), 1, "user", "name", _global_path);
const $if_content__input_label__$global_user_name__script = _fill_global_script_patch("__tests__/template.marko_1_input_label#0:4_$global_user_name#0:9 ^input_label", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "user").name, $scope._.input_label);
}, 2, "user", "name", _global_path);
const $if_content__input_label__$global_user_name = $if_content__input_label__$global_user_name__script;
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => {
	$if_content__input_label__$global_user($scope);
	$if_content__input_label__$global_user_name($scope);
}, "__tests__/template.marko_1_input_label#0:4/setup");
const $if_content__setup = $if_content__input_label;
const $if = /*@__PURE__*/ _if("#text/1", "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#5/fill", "open/5", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
