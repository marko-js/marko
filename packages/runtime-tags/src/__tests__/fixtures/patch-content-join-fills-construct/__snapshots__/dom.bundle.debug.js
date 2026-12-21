// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_items#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_items$1($scope["#childScope/0"], $scope._.input_items)));
const $if_content__setup = ($scope) => {
	$if_content__input_items._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_items($scope, input.items);
};
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/box.marko
const $template$3 = "";
const $walks$3 = "";
const $value = /*@__PURE__*/ _fill("__tests__/tags/box.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/0", ($scope) => _return($scope, $scope.value)));
function $setup$3($scope) {
	_return_change($scope, $valueChange($scope));
	$value($scope, null);
}
const $valueChange = ($scope) => function(next) {
	$value($scope, next);
};
_resumed["__tests__/tags/box.marko/fn/$valueChange#0"] = $valueChange;
var box_default = /*@__PURE__*/ _template("__tests__/tags/box.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$3));

// tags/counter.marko
const $template$2 = "<button class=tick> </button>";
const $walks$2 = " D l";
const $input_base__OR__tick = /*@__PURE__*/ _or_setup("__tests__/tags/counter.marko/setup/input_base+tick#2", 6, ($scope) => _text($scope["#text/1"], $scope.input_base + $scope.tick));
const $tick = /*@__PURE__*/ _fill("__tests__/tags/counter.marko/fill/tick#1", /*@__PURE__*/ _fill_let("tick/5", $input_base__OR__tick));
const $setup__script$1 = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$tick($scope, +$scope.tick + 1);
}));
function $setup$2($scope) {
	$tick($scope, 0);
	$setup__script$1($scope);
}
const $input_base = /*@__PURE__*/ _const("input_base", $input_base__OR__tick);
const $input$2 = ($scope, input) => $input_base($scope, input.base);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/panel.marko
const $template$1 = "<section><h2>Panel</h2><div class=aside><!></div></section>";
const $walks$1 = "DbD%m";
const $setup$1 = ($_) => {};
const $input_aside_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_aside = $dynamicTag;
const $input$1 = ($scope, input) => $input_aside($scope, input.aside);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, $walks$1, 0, $input$1);

// page.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=bonus>bonus</button><!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}& b%c`)("");
const $aside_content__bonus__OR__p_base__OR__item_n = /*@__PURE__*/ _or_setup("__tests__/page.marko/setup/bonus+p_base+item_n#9", 1, ($scope) => $input_base($scope["#childScope/0"], ($scope._._.bonus ?? $scope._._.p_base) + $scope._.item_n), 2);
const $aside_content__bonus = /*@__PURE__*/ _closure_get_setup("__tests__/page.marko/subscribe/bonus#3", "bonus/10", $aside_content__bonus__OR__p_base__OR__item_n, ($scope) => $scope._._);
const $aside_content__setup = ($scope) => {
	$aside_content__bonus($scope);
	$aside_content__p_base($scope);
	$aside_content__item_n($scope);
	$setup$2($scope["#childScope/0"]);
};
const $aside_content__p_base = /*@__PURE__*/ _closure_get_setup("__tests__/page.marko/subscribe/p_base#8", "p_base/11", $aside_content__bonus__OR__p_base__OR__item_n, ($scope) => $scope._._, "__tests__/page.marko/subscribers/p_base#7", 0);
const $aside_content__item_n = /*@__PURE__*/ _closure_get_setup("__tests__/page.marko/subscribe/item_n#4", "item_n/12", $aside_content__bonus__OR__p_base__OR__item_n);
const $aside_content = /*@__PURE__*/ _content("__tests__/page.marko/content#2", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2), $aside_content__setup);
const $for_content__setup = ($scope) => $input_aside($scope["#childScope/0"], attrTag({ content: $aside_content($scope) }));
const $for_content__$params = ($scope, item) => $for_content__item_n($scope, item?.n);
const $for_content__item_n__closure = /*@__PURE__*/ _closure($aside_content__item_n);
const $for_content__item_n = /*@__PURE__*/ _const("item_n", $for_content__item_n__closure);
const $bonus__closure = /*@__PURE__*/ _closure($aside_content__bonus);
const $bonus = _var_resume("__tests__/page.marko/var/bonus#0", /*@__PURE__*/ _const("bonus", $bonus__closure));
const $p = ($scope, p) => $p_base($scope, p?.base);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/page.marko/global/$global_data#5", ($scope) => $p($scope, $scope.$global.data), "data");
const $setup__script = _script("__tests__/page.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	_var_change($scope["#childScope/0"], 5, "bonus");
}));
function $setup($scope) {
	$setup$3($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $bonus);
	$setup__$global_data($scope);
	$setup__script($scope);
}
const $p_base__closure = /*@__PURE__*/ _closure($aside_content__p_base);
const $p_base = /*@__PURE__*/ _const("p_base", $p_base__closure);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/3", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => $input_items($scope, input.items);
var page_default = /*@__PURE__*/ _template("__tests__/page.marko", $template, $walks, $setup, $input);
