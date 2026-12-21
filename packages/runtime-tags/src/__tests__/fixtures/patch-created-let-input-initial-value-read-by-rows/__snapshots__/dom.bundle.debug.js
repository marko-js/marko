// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $for_content__sel__OR__item = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/sel+item#6", 5, ($scope) => _text($scope["#text/1"], $scope.item === $scope._.sel ? "*" : ""));
const $for_content__sel = /*@__PURE__*/ _for_closure("#text/0", $for_content__sel__OR__item, 8);
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__sel($scope._, $scope.item);
}));
const $for_content__setup = ($scope) => {
	$for_content__sel._($scope);
	$for_content__setup__script($scope);
};
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => {
	_text($scope["#text/2"], $scope.item);
	$for_content__sel__OR__item($scope);
});
const $for_content__$params = $for_content__item;
const $if_content__sel = /*@__PURE__*/ _fill("__tests__/template.marko/fill/sel#2", /*@__PURE__*/ _fill_let("sel/2", $for_content__sel));
const $if_content__input_i__OR__items = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_i+items#4", 1, ($scope) => $if_content__sel($scope, $scope._.items[$scope._.input_i]));
const $if_content__input_i = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_i#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_i__OR__items));
const $if_content__setup = ($scope) => {
	$if_content__input_i._($scope);
	$if_content__items._($scope);
};
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button><!><!></button>", " D%b%", $for_content__setup, $for_content__$params);
const $if_content__items = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	$if_content__for($scope, [$scope._.items]);
	$if_content__input_i__OR__items($scope);
});
const $items = /*@__PURE__*/ _const("items");
function $setup($scope) {
	$items($scope, [1, 2]);
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_i($scope, input.i);
};
const $input_i = /*@__PURE__*/ _const("input_i", $if_content__input_i);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
