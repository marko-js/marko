// tags/icon.marko
const $template$2 = "<svg viewBox=\"0 0 1 1\"><title></title></svg>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_name = ($scope, input_name) => _text_content($scope["#title/0"], input_name);
const $input$2 = ($scope, input) => $input_name($scope, input.name);
var icon_default = /*@__PURE__*/ _template("__tests__/tags/icon.marko", $template$2, "D l", 0, $input$2);

// tags/navx.marko
const $template$1 = "<nav></nav><main></main>";
const $walks$1 = " b b";
const $setup$1 = ($_) => {};
const $if_content__input_page$1 = /*@__PURE__*/ _register("__tests__/tags/navx.marko/setup/input_page#4", /*@__PURE__*/ _if_closure("#main/1", 0, ($scope) => _text($scope["#text/0"], $scope._.input_page)));
const $if_content__setup$1 = $if_content__input_page$1;
const $for_content__input_path__OR__item_href = /*@__PURE__*/ _or_setup("__tests__/tags/navx.marko/setup/input_path+item_href#2", 6, ($scope) => _attr_class_item($scope["#a/0"], "active", $scope.item_href === $scope._.input_path));
const $for_content__input_path = /*@__PURE__*/ _register("__tests__/tags/navx.marko/setup/input_path#1", /*@__PURE__*/ _for_closure("#nav/0", $for_content__input_path__OR__item_href, 7));
const $for_content__setup = $for_content__input_path;
const $for_content__item_href = /*@__PURE__*/ _const("item_href", ($scope) => {
	_attr($scope["#a/0"], "href", $scope.item_href);
	$for_content__input_path__OR__item_href($scope);
});
const $for_content__$params = ($scope, item) => {
	$for_content__item_href($scope, item?.href);
	$input_name($scope["#childScope/1"], item?.icon);
	_text($scope["#text/2"], item?.label);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#nav/0", /*@__PURE__*/ ((_w0) => `<a class=link>${_w0}<span> </span></a>`)($template$2), /*@__PURE__*/ ((_w0) => ` D/${_w0}&D m`)("D l"), $for_content__setup, $for_content__$params);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items]);
const $if$1 = /*@__PURE__*/ _if("#main/1", "<p> </p>", "D ", $if_content__setup$1);
const $input_page$1 = /*@__PURE__*/ _const("input_page", ($scope) => {
	$if$1($scope, $scope.input_page ? 0 : 1);
	$if_content__input_page$1($scope);
});
const $input$1 = ($scope, input) => {
	$input_items$1($scope, input.items);
	$input_path($scope, input.path);
	$input_page$1($scope, input.page);
};
const $input_path = /*@__PURE__*/ _const("input_path", $for_content__input_path);
var navx_default = /*@__PURE__*/ _template("__tests__/tags/navx.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<!><!><button class=p>p</button>";
const $walks = "b%b b";
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_items#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_items$1($scope["#childScope/0"], $scope._.input_items)));
const $if_content__setup = ($scope) => {
	$if_content__input_items._($scope);
	$if_content__input_page._($scope);
	$if_content__path._($scope);
};
const $if_content__input_page = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_page#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_page$1($scope["#childScope/0"], $scope._.input_page)));
const $if_content__path = /*@__PURE__*/ _register("__tests__/template.marko/setup/path#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_path($scope["#childScope/0"], $scope._.path)));
const $path = /*@__PURE__*/ _fill("__tests__/template.marko/fill/path#1", /*@__PURE__*/ _fill_let("path/7", $if_content__path));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$path($scope, $scope.path === "/a" ? "/b" : "/a");
}));
function $setup($scope) {
	$path($scope, "/a");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_items($scope, input.items);
	$input_page($scope, input.page);
};
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
const $input_page = /*@__PURE__*/ _const("input_page", $if_content__input_page);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
