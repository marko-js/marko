// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&`)($walks$1);
const $if_content__g = /*@__PURE__*/ _register("__tests__/template.marko/setup/g#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.g())));
const $if_content__setup = $if_content__g;
const $for_content__g = /*@__PURE__*/ _const("g", $if_content__g);
const $for_content__v = /*@__PURE__*/ _const("v", ($scope) => $for_content__g($scope, $g($scope)));
const $for_content__input_a__OR__item = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_a+item#4", 3, ($scope) => $for_content__v($scope, $scope._.input_a + $scope.item));
const $for_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#2", /*@__PURE__*/ _for_closure("#text/0", $for_content__input_a__OR__item, 7));
const $for_content__setup = ($scope) => {
	$for_content__input_a._($scope);
	$for_content__input_x._($scope);
};
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content__setup);
const $for_content__input_x = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_x#3", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.input_x ? 0 : 1), 8));
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__input_a__OR__item);
const $for_content__$params = $for_content__item;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
}
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_a($scope, input.a);
	$input_x($scope, input.x);
};
const $input_a = /*@__PURE__*/ _const("input_a", $for_content__input_a);
const $input_x = /*@__PURE__*/ _const("input_x", $for_content__input_x);
const $g = ($scope) => function() {
	return $scope.v;
};
_resumed[_filled_id("__tests__/template.marko/fn/$g#0 v")] = $g;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $n = /*@__PURE__*/ _fill("__tests__/tags/counter.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/2", ($scope) => _text($scope["#text/1"], $scope.n)));
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template, $walks, $setup);
