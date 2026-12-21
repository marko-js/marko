// tags/child.marko
const $template$1 = "<pre></pre>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_fn__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_fn#0 input_fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		const f = $scope.input_fn;
		el.textContent = f();
		console.log((el.f === f ? "same:" : "new:") + f());
		el.f = f;
	}
});
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__script);
const $input$1 = ($scope, input) => $input_fn($scope, input.fn);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__item_show__OR__item_y__OR__item_x = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/item_show+item_y+item_x#3", 6, ($scope) => $for_content__dynamicTag($scope, $scope.item_show ? child_default : null, ($_) => ({ fn: $scope.item_y > 0 ? $fn($scope) : $fn2 })), 2);
const $for_content__item_show = /*@__PURE__*/ _const("item_show", $for_content__item_show__OR__item_y__OR__item_x);
const $for_content__item_y = /*@__PURE__*/ _const("item_y", $for_content__item_show__OR__item_y__OR__item_x);
const $for_content__item_x = /*@__PURE__*/ _const("item_x", $for_content__item_show__OR__item_y__OR__item_x);
const $for_content__$params = ($scope, item) => {
	$for_content__item_show($scope, item?.show);
	$for_content__item_y($scope, item?.y);
	$for_content__item_x($scope, item?.x);
};
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
function $fn2() {
	return "b";
}
const $fn = ($scope) => () => "a:" + $scope.item_x;
_resumed["__tests__/template.marko/fn/$fn2#1"] = $fn2;
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 item_x")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
