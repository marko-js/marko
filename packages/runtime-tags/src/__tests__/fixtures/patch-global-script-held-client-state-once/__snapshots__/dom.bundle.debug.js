// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $await_content__count__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect/count#1", /*@__PURE__*/ _global_or(0, _script_patch("__tests__/template.marko/effect/count#1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "brand"), $scope._.count);
})), "brand");
const $await_content__count__$global_brand = $await_content__count__$global_brand__script;
const $await_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#2", "count/6", $await_content__count__$global_brand);
const $await_content__setup = $await_content__count;
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/5", $count__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$await_content($scope);
	$count($scope, 0);
	$setup__script($scope);
}
const $await_content = /*@__PURE__*/ _await_content("#text/1", 0, 0, $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1");
const $input_promise = $await_promise;
const $input = ($scope, input) => $input_promise($scope, input.promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
