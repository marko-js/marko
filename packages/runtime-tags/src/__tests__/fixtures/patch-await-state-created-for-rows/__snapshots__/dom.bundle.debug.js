// template.marko
const $template = "<button class=open>inc</button><!><!>";
const $walks = " b%c";
const $await_content__item = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item#1", "item/7", ($scope) => _text($scope["#text/0"], $scope._.item));
const $await_content__setup = $await_content__item;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__n = /*@__PURE__*/ _register("__tests__/template.marko/setup/n#4", /*@__PURE__*/ _for_closure("#text/1", ($scope) => $for_content__await_promise($scope, Promise.resolve($scope._.n)), 6));
const $for_content__setup = ($scope) => {
	$for_content__n._($scope);
	$await_content($scope);
};
const $for_content__item__closure = /*@__PURE__*/ _closure($await_content__item);
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__item__closure);
const $for_content__$params = $for_content__item;
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/5", $for_content__n));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
