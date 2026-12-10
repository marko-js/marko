// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $await_content__count__$global_brand__script = _fill_global_script("__tests__/template.marko_1_count#0:5_$global_brand#0:9", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "brand"), $scope._.count);
}, 0, "brand");
const $await_content__count__$global_brand = $await_content__count__$global_brand__script;
const $await_content__count = /*@__PURE__*/ _closure_get("count/6", $await_content__count__$global_brand, "__tests__/template.marko_1_count#0:5/subscribe");
const $await_content__setup = $await_content__count;
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", $count__closure);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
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
