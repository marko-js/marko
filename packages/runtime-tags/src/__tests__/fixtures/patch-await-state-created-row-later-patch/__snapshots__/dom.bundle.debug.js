// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $await_content__item_label = /*@__PURE__*/ _closure_get("item_label/10", ($scope) => _text($scope["#text/0"], $scope._.item_label), "__tests__/template.marko_2_item_label#1:3/subscribe");
const $await_content__setup = $await_content__item_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__p = /*@__PURE__*/ _for_closure("#text/2", ($scope) => $for_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:7/setup", 9);
const $for_content__setup = ($scope) => {
	$for_content__p._($scope);
	$await_content($scope);
};
const $for_content__$params = ($scope, item) => $for_content__item_label($scope, item?.label);
const $for_content__item_label__closure = /*@__PURE__*/ _closure($await_content__item_label);
const $for_content__item_label = /*@__PURE__*/ _const("item_label", $for_content__item_label__closure);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $for_content__p);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#8/fill", "resolve/8", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/2", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
