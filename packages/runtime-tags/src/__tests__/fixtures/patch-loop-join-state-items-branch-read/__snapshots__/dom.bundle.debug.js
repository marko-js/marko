// tags/child.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
const $setup$1 = ($_) => {};
const $for_content__input_b__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_b+item#4", 3, ($scope) => _text($scope["#text/0"], $scope._.input_b + $scope.item));
const $for_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#3", /*@__PURE__*/ _for_closure("#text/1", $for_content__input_b__OR__item, 7));
const $for_content__setup = $for_content__input_b;
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__input_b__OR__item);
const $for_content__$params = $for_content__item;
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_b)));
const $if_content__setup = $if_content__input_b;
const $if = /*@__PURE__*/ _if("#text/0", "<i> </i>", "D ", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items]);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_b$1($scope, input.b);
	$input_items$1($scope, input.items);
};
const $input_b$1 = /*@__PURE__*/ _const("input_b", ($scope) => {
	$if_content__input_b($scope);
	$for_content__input_b($scope);
});
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=l>l</button><button class=s>s</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)($walks$1, $walks$1);
const $list = /*@__PURE__*/ _fill("__tests__/template.marko/fill/list#1", /*@__PURE__*/ _fill_let("list/9", ($scope) => $input_items$1($scope["#childScope/0"], $scope.list)));
const $show = /*@__PURE__*/ _fill("__tests__/template.marko/fill/show#2", /*@__PURE__*/ _fill_let("show/10", ($scope) => $input_show$1($scope["#childScope/0"], $scope.show)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$list($scope, $scope.list.concat("r"));
	});
	_on($scope["#button/3"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	$list($scope, ["p", "q"]);
	$show($scope, true);
	$setup__script($scope);
}
const $input_b = ($scope, input_b) => {
	$input_b$1($scope["#childScope/0"], input_b);
	$input_b$1($scope["#childScope/1"], input_b);
};
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/1"], input_items);
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/1"], input_show);
const $input = ($scope, input) => {
	$input_b($scope, input.b);
	$input_items($scope, input.items);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
