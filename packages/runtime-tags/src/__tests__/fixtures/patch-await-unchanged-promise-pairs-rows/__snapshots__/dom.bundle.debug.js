// template.marko
const $template = "<button>set</button><p> </p><!><!>";
const $walks = " bD l%c";
const $await_content__count__OR__value = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+value#5", 3, ($scope) => _text($scope["#text/0"], $scope._._.count + $scope.value));
const $await_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#1", "count/7", $await_content__count__OR__value, ($scope) => $scope._._);
const $await_content__setup = $await_content__count;
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__count__OR__value);
const $await_content__$params = $await_content__value;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__setup = $await_content;
const $for_content__$params = ($scope, i) => $for_content__await_promise($scope, resolveAfter(i, 1));
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/6", $count__closure));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, 5);
}));
function $setup($scope) {
	$count($scope, 1);
	$for($scope, [[1, 2]]);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
