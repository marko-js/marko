// tags/child.marko
const $template$1 = "<div></div><!><!>";
const $walks$1 = " b%c";
const $setup$1 = ($_) => {};
const $for_content__input_b__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_b+item#3", 3, ($scope) => _text($scope["#text/0"], $scope._.input_b + $scope.item));
const $for_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#2", /*@__PURE__*/ _for_closure("#text/1", $for_content__input_b__OR__item, 6));
const $for_content__setup = $for_content__input_b;
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__input_b__OR__item);
const $for_content__$params = $for_content__item;
const $input_b__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_b#0 input_b"), ($scope) => _debug_el_read($scope["#div/0"]).textContent = "s:" + $scope.input_b);
const $input_b$1 = /*@__PURE__*/ _const("input_b", ($scope) => {
	$for_content__input_b($scope);
	$input_b__script($scope);
});
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input$1 = ($scope, input) => {
	$input_b$1($scope, input.b);
	$input_items($scope, input.items);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=l>l</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $list = /*@__PURE__*/ _fill("__tests__/template.marko/fill/list#1", /*@__PURE__*/ _fill_let("list/5", ($scope) => $input_items($scope["#childScope/0"], $scope.list)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$list($scope, $scope.list.concat("r"));
}));
function $setup($scope) {
	$list($scope, ["p", "q"]);
	$setup__script($scope);
}
const $input_b = ($scope, input_b) => $input_b$1($scope["#childScope/0"], input_b);
const $input = ($scope, input) => $input_b($scope, input.b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
