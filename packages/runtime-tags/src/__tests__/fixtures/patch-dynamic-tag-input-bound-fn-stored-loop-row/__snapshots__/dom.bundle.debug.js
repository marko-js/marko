// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $Show_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content_resume("__tests__/template.marko/content#1", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__input_on__OR__Show__OR__item = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Show+item#5", 3, ($scope) => $for_content__dynamicTag($scope, $scope._.input_on ? $scope._.Show : null, ($_) => ({ fn: $fn($scope) })), 2);
const $for_content__input_on = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_on#4", /*@__PURE__*/ _for_closure("#text/0", $for_content__input_on__OR__Show__OR__item, 6));
const $for_content__setup = ($scope) => {
	$for_content__input_on._($scope);
	$for_content__Show._($scope);
};
const $for_content__Show = /*@__PURE__*/ _for_closure("#text/0", $for_content__input_on__OR__Show__OR__item, 7);
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__input_on__OR__Show__OR__item);
const $for_content__$params = $for_content__item;
const $Show = /*@__PURE__*/ _const("Show");
function $setup($scope) {
	$Show($scope, { content: $Show_content($scope) });
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_on($scope, input.on);
};
const $input_on = /*@__PURE__*/ _const("input_on", $for_content__input_on);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.item;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 item")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
