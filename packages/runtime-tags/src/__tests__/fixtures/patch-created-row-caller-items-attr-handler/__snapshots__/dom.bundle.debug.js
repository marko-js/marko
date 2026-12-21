// tags/navlist.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content__input_path__OR__item_href = /*@__PURE__*/ _or_setup("__tests__/tags/navlist.marko/setup/input_path+item_href#3", 5, ($scope) => _attr_class_item($scope["#a/0"], "active", $scope.item_href === $scope._.input_path));
const $for_content__input_path = /*@__PURE__*/ _register("__tests__/tags/navlist.marko/setup/input_path#2", /*@__PURE__*/ _for_closure("#text/0", $for_content__input_path__OR__item_href, 5));
const $for_content__setup__script = _script("__tests__/tags/navlist.marko/effect#0", ($scope) => _on($scope["#a/0"], "click", function(e) {
	e.preventDefault();
	e.target.textContent += $scope.item_href;
}));
const $for_content__setup = ($scope) => {
	$for_content__input_path._($scope);
	$for_content__setup__script($scope);
};
const $for_content__item_href = /*@__PURE__*/ _const("item_href", ($scope) => {
	_attr($scope["#a/0"], "href", $scope.item_href);
	$for_content__input_path__OR__item_href($scope);
});
const $for_content__$params = ($scope, item) => {
	$for_content__item_href($scope, item?.href);
	_text($scope["#text/1"], item?.label);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<a class=link> </a>", " D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input$1 = ($scope, input) => {
	$input_items($scope, input.items);
	$input_path$1($scope, input.path);
};
const $input_path$1 = /*@__PURE__*/ _const("input_path", $for_content__input_path);
var navlist_default = /*@__PURE__*/ _template("__tests__/tags/navlist.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = "<!><!><button class=add>add</button>";
const $walks = "b%b b";
const $if_content__input_path = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_path#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_path$1($scope["#childScope/0"], $scope._.input_path)));
const $if_content__setup = ($scope) => {
	$if_content__input_path._($scope);
	$if_content__items._($scope);
};
const $if_content__items = /*@__PURE__*/ _register("__tests__/template.marko/setup/items#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_items($scope["#childScope/0"], $scope._.items)));
const $items = /*@__PURE__*/ _fill("__tests__/template.marko/fill/items#1", /*@__PURE__*/ _fill_let("items/6", $if_content__items));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$items($scope, $scope.items.concat({
		href: "/b",
		label: "B"
	}));
}));
function $setup($scope) {
	$items($scope, [{
		href: "/a",
		label: "A"
	}]);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_path($scope, input.path);
};
const $input_path = /*@__PURE__*/ _const("input_path", $if_content__input_path);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
