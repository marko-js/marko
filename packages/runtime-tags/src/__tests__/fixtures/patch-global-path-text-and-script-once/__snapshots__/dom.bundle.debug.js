// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__input_label__$global_user = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_user#3"), /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "user").name + $scope._.input_label)), "user", "name", 0);
const $if_content__input_label__$global_user_name__script = _fill_global_resume(/*@__PURE__*/ _global_path("__tests__/template.marko/effect/input_label#1"), /*@__PURE__*/ _global_or(2, _script_patch(_filled_id("__tests__/template.marko/effect/input_label#1 ^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "user").name, $scope._.input_label);
})), "user", "name", 0);
const $if_content__input_label__$global_user_name = $if_content__input_label__$global_user_name__script;
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => {
	$if_content__input_label__$global_user($scope);
	$if_content__input_label__$global_user_name($scope);
}));
const $if_content__setup = $if_content__input_label;
const $if = /*@__PURE__*/ _if("#text/1", "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
