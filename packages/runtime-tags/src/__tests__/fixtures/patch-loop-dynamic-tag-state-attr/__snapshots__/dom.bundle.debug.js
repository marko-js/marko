// template.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $i2pdiv_content__i = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/i#2", "i/7", ($scope) => _text($scope["#text/0"], $scope._.i), 0, "__tests__/template.marko/subscribers/i#7", 0);
const $i2pdiv_content__setup = $i2pdiv_content__i;
const $i2pdiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", " ", " ", $i2pdiv_content__setup);
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $i2pdiv_content);
const $for_content__count__OR__i = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+i#6", 3, ($scope) => $for_content__dynamicTag($scope, $scope.i % 2 ? "p" : "div", ($_) => ({ "data-n": $scope._.count })));
const $for_content__count = /*@__PURE__*/ _register("__tests__/template.marko/setup/count#5", /*@__PURE__*/ _for_closure("#text/0", $for_content__count__OR__i, 6));
const $for_content__setup = $for_content__count;
const $for_content__i__closure = /*@__PURE__*/ _closure($i2pdiv_content__i);
const $for_content__i = /*@__PURE__*/ _const("i", ($scope) => {
	$for_content__count__OR__i($scope);
	$for_content__i__closure($scope);
});
const $for_content__$params = $for_content__i;
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/5", $for_content__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
