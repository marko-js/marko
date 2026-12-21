// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $if_content__text__$global_user_name__script = _fill_global_resume(/*@__PURE__*/ _global_path("__tests__/template.marko/effect/text#1"), /*@__PURE__*/ _global_or(0, _script_patch("__tests__/template.marko/effect/text#1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "user").name, $scope._.text);
})), "user", "name", 0);
const $if_content__text__$global_user_name = $if_content__text__$global_user_name__script;
const $if_content__text = /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__text__$global_user_name);
const $if_content__setup = $if_content__text;
const $text = /*@__PURE__*/ _const("text", $if_content__text);
const $input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+count#4", 6, ($scope) => $text($scope, $scope.input_label + $scope.count));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/5", $input_label__OR__count));
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $open = _fill_resume("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/8", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$open($scope, true);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__count);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
