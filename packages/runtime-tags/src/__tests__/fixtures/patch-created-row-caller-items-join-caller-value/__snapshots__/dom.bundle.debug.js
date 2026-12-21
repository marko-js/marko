// tags/child.marko
const $template$1 = "<!><!><!><button class=t>t</button>";
const $walks$1 = "b%b%b b";
const $for_content__input_b__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_b+item#5", 3, ($scope) => _text($scope["#text/0"], $scope._.input_b + $scope.item));
const $for_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#4", /*@__PURE__*/ _for_closure("#text/1", $for_content__input_b__OR__item, 8));
const $for_content__setup = $for_content__input_b;
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__input_b__OR__item);
const $for_content__$params = $for_content__item;
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_b)));
const $if_content__setup$1 = $if_content__input_b;
const $if$1 = /*@__PURE__*/ _if("#text/0", "<i> </i>", "D ", $if_content__setup$1);
const $open = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/7", ($scope) => $if$1($scope, $scope.open ? 0 : 1)));
const $setup__script$1 = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script$1($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input$1 = ($scope, input) => {
	$input_b($scope, input.b);
	$input_items($scope, input.items);
};
const $input_b = /*@__PURE__*/ _const("input_b", ($scope) => {
	$if_content__input_b($scope);
	$for_content__input_b($scope);
});
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><button class=l>l</button><button class=bb>b</button>";
const $walks = "b%b b b";
const $if_content__list = /*@__PURE__*/ _register("__tests__/template.marko/setup/list#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_items($scope["#childScope/0"], $scope._.list)));
const $if_content__setup = ($scope) => {
	$if_content__list._($scope);
	$if_content__b._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__b = /*@__PURE__*/ _register("__tests__/template.marko/setup/b#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_b($scope["#childScope/0"], $scope._.b)));
const $list = /*@__PURE__*/ _fill("__tests__/template.marko/fill/list#1", /*@__PURE__*/ _fill_let("list/6", $if_content__list));
const $b = /*@__PURE__*/ _fill("__tests__/template.marko/fill/b#2", /*@__PURE__*/ _fill_let("b/7", $if_content__b));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$list($scope, $scope.list.concat("r"));
	});
	_on($scope["#button/2"], "click", function() {
		$b($scope, $scope.b + "!");
	});
});
function $setup($scope) {
	$list($scope, ["p", "q"]);
	$b($scope, "m");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
