// template.marko
const $Show_content__walks = " b b";
const $Show_content__template = "<button class=call>call</button><pre></pre>";
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => $Show_content__fn($scope["#childScope/0"], $fn($scope)));
const $for_content__$params = $for_content__item;
const $Show_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__$temp($scope, $params2[0]);
const $Show_content__$temp = ($scope, $temp) => $Show_content__fn($scope, $temp.fn);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", $Show_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Show_content__walks), 0, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_items#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__for($scope, [$scope._.input_items])));
const $if_content__setup = $if_content__input_items;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_items($scope, input.items);
};
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.item;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 item")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
