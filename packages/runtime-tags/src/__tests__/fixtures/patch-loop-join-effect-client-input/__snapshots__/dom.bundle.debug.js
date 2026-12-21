// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content__input_a__OR__item__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_a+item#0 ^input_a item"), ($scope) => _debug_el_read($scope["#div/1"]).textContent = "s:" + $scope.item + $scope._.input_a);
const $for_content__input_a__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_a+item#3", 4, ($scope) => {
	_text($scope["#text/0"], $scope._.input_a + $scope.item);
	$for_content__input_a__OR__item__script($scope);
});
const $for_content__input_a = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_a#2", /*@__PURE__*/ _for_closure("#text/0", $for_content__input_a__OR__item, 5));
const $for_content__setup = $for_content__input_a;
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__input_a__OR__item);
const $for_content__$params = $for_content__item;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p> </p><div></div>", "D l ", $for_content__setup, $for_content__$params);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items]);
const $input$1 = ($scope, input) => {
	$input_items$1($scope, input.items);
	$input_a($scope, input.a);
};
const $input_a = /*@__PURE__*/ _const("input_a", $for_content__input_a);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)("b%c", "b%c");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/7", ($scope) => $input_a($scope["#childScope/1"], "m" + $scope.n)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_x = ($scope, input_x) => $input_a($scope["#childScope/0"], input_x);
const $input_items = ($scope, input_items) => {
	$input_items$1($scope["#childScope/0"], input_items);
	$input_items$1($scope["#childScope/1"], input_items);
};
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
